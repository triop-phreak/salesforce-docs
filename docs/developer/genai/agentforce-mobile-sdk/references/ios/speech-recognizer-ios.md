---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fb30359b593ba87007a7729d5f35f269c1cba52652d06f574dcfe6136c47a3c
title: SpeechRecognizer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/speech-recognizer-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/speech-recognizer-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e89a9ca9856e0ab27fcce790af9294d78132f7bf6a991d2a3e9356083035217
products:
  - Agentforce
---
# SpeechRecognizer

## Overview

A helper for transcribing speech to text using SFSpeechRecognizer and AVAudioEngine.

**note:** As of Agentforce Mobile SDK 262.3, the SDK no longer ships `SpeechRecognizer` as a default `AgentforceSpeechTranscriber` implementation. Speech-to-text is not on by default — if you don't set `speechRecognizer` on [`AgentforceConfiguration`](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-configuration-ios.md), users don't get SDK-managed voice dictation into the chat input.

If you don't need custom speech-to-text behavior, no action is required: users can dictate into the chat input field using the platform's native keyboard mic instead, since iOS's built-in keyboard dictation is more stable and doesn't require any SDK configuration.

If you want SDK-managed speech-to-text, implement `AgentforceSpeechTranscriber` yourself and pass it to `AgentforceConfiguration.speechRecognizer`. See [Implement a Custom Speech-to-Text Provider](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guides/ios/agentforce-mobile-sdk-ios-voice.md#implement-a-custom-speech-to-text-provider-agentforcespeechtranscriber) for what's documented about conforming to the protocol.

## Declaration

```swift
actor SpeechRecognizer
```

## Properties

| Property   | Type                                   | Description                                                            |
| ---------- | -------------------------------------- | ---------------------------------------------------------------------- |
| `delegate` | `AgentforceSpeechTranscriberDelegate?` | The delegate that receives real-time updates during speech recognition |

## Methods

| Method              | Signature                                                   | Description                                                                |
| ------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------- |
| `startTranscribing` | `startTranscribing(completion: @escaping (Error?) -> Void)` | Starts the speech recognition session and begins listening for audio input |
| `stopTranscribing`  | `stopTranscribing()`                                        | Stops the current speech recognition session                               |

## Conform to AgentforceSpeechTranscriber

`SpeechRecognizer` is the SDK's former default implementation of the `AgentforceSpeechTranscriber` protocol. A conforming type must supply:

| Member | Signature | Description |
| --- | --- | --- |
| `startTranscribing` | `func startTranscribing(completion: @escaping (Error?) -> Void)` | Starts the speech recognition session and begins listening for audio input. Calls `completion` with `nil` on success or an `Error` on failure. Runs on the main actor. |
| `stopTranscribing` | `func stopTranscribing()` | Stops the current speech recognition session and releases audio resources. Runs on the main actor. |
| `delegate` | `var delegate: AgentforceSpeechTranscriberDelegate? { get set }` | Receives real-time updates during speech recognition. |

These three members are the complete `AgentforceSpeechTranscriber` protocol contract — there are no other required members or initializers.

Pass your conforming instance to `AgentforceConfiguration.speechRecognizer` to wire it into the SDK. See [AgentforceConfiguration](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-configuration-ios.md).

### AgentforceSpeechTranscriberDelegate

Your delegate implementation must supply:

| Member | Type | Description |
| --- | --- | --- |
| `isTranscribing` | `Bool` | Whether a recognition session is currently active. Set to `true` when `startTranscribing` succeeds, and `false` when `stopTranscribing` is called or the session ends. |
| `transcript` | `String` | The current speech-to-text result, updated continuously as recognition progresses. |

`AgentforceSpeechTranscriberDelegate` and both `AgentforceSpeechTranscriber` methods run on the main actor, so it's safe to update UI directly from these members without additional synchronization.

## See also

- [AgentforceConfiguration](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-configuration-ios.md) — set your custom `AgentforceSpeechTranscriber` via the `speechRecognizer` property
- [Set Up Agentforce Voice for iOS](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guides/ios/agentforce-mobile-sdk-ios-voice.md#speech-to-text-for-chat-input-agentforcespeechtranscriber) — removal notice and implementation guidance for 262.3
