# AI Interaction User Flows

This document defines the end-to-end system interactions across four core AI UX patterns: multi-turn chat, proactive assistive actions, human-in-the-loop review gates, and graceful fallback recovery.

---

## 1. Multi-Turn Chat Flow

Covers initial page hydration, prompt submission, Server-Sent Events (SSE) token streaming, and contextual follow-up turns.

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Backend
    participant Model

    User->>Frontend: Loads chat interface
    Frontend->>Backend: GET /api/conversations/:id
    Backend-->>Frontend: Returns history & session token
    User->>Frontend: Enters prompt & submits
    Frontend->>Frontend: Appends optimistic user message & disables input
    Frontend->>Backend: POST /api/chat (messages[])
    Backend->>Model: Streams completion request
    loop Token Stream
        Model-->>Backend: Emits token chunk
        Backend-->>Frontend: SSE data: { delta }
        Frontend->>Frontend: Appends token to active assistant bubble
    end
    Model-->>Backend: Emits [DONE] signal
    Backend->>Backend: Persists turn to database
    Backend-->>Frontend: Closes stream
    Frontend->>Frontend: Re-enables input & focuses textarea
    User->>Frontend: Submits follow-up prompt referencing prior turn
    Frontend->>Backend: POST /api/chat (full conversation array)
    Backend->>Model: Sends full context window
    Model-->>Frontend: Streams contextual response