---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25292175c7f97e270a1b079bfac93631db813b1680380909e0a7b998530b7c0d
title: Display Names
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/android/agentforce-display-name-type-android.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-display-name-type-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf0d1e6061548dd573c6d6ac1810749226aa8b843207f6b2ce74df14689d7f02
products:
  - Agentforce
---
# Display Names

`enum class AgentforceDisplayNameType`

Enumerates every user-visible string in the Agentforce SDK UI that your app can override. Use these values as keys in the `displayNames` map to replace built-in titles, hints, button labels, and messages with your own copy.

All theming types live in the package `com.salesforce.android.agentforcesdk.components.theme`.

## Override a display name

Map an `AgentforceDisplayNameType` to your own text in an `AgentforceThemeOverrides` bag.

```kotlin
import com.salesforce.android.agentforcesdk.components.theme.AgentforceDisplayNameType
import com.salesforce.android.agentforcesdk.components.theme.AgentforceThemeOverrides
import com.salesforce.android.agentforcesdk.components.theme.AgentforceTheming

val theming = AgentforceTheming.Overrides(
    AgentforceThemeOverrides(
        displayNames = mapOf(
            AgentforceDisplayNameType.ServiceAIAgentName to "Acme Assistant",
            AgentforceDisplayNameType.InputTextPlaceholder to "Ask me anything...",
            AgentforceDisplayNameType.PreChatSubmitButton to "Connect with Support",
        )
    )
)
```

Any slot you leave out keeps the SDK default, which is a localized Android string resource. Overriding a slot replaces it in every locale, so supply your own localization if you support more than one language.

An empty string counts as unset. The SDK falls back to the default resource rather than rendering nothing.

Preserve format placeholders. Slots whose default contains `%s`, `%d`, or `%1$s` are formatted at render time. If your override has an invalid format string, the SDK logs a warning and falls back to the default rather than crashing.

Some defaults contain Markdown. The two routing and wait-time strings render bold Markdown; keep the markers if you want the same emphasis.

## Values

There are 45 slots.

### Agent identity

| Value                   | Default text | String resource    | Where it appears                                                                                               |
| ----------------------- | ------------ | ------------------ | -------------------------------------------------------------------------------------------------------------- |
| `ServiceAgentChatTitle` | Agentforce   | `af__window_title` | Service Agent (MIAW) chat header. Service Agent configuration only, not Employee Agent configuration.          |
| `ServiceAIAgentName`    | Agentforce   | `af__window_title` | AI agent response avatar label. Service Agent configuration only, not Employee Agent configuration.           |

### Chat input and action menu

| Value                    | Default text       | String resource                 | Where it appears                         |
| ------------------------ | ------------------ | ------------------------------- | ---------------------------------------- |
| `InputTextPlaceholder`   | How can I help?    | `af__input_hint`                | Chat input field placeholder             |
| `ActionMenuFileUpload`   | Upload a File      | `af__action_upload_file`        | Attachment menu, upload file option      |
| `ActionMenuTakePhoto`    | Take a Photo       | `af__action_take_photo`         | Attachment menu, take photo option       |
| `ActionMenuPhotoLibrary` | View Photo Library | `af__action_view_photo_library` | Attachment menu, photo library option    |

### End chat

| Value                       | Default text                                             | String resource        | Where it appears                           |
| --------------------------- | -------------------------------------------------------- | ---------------------- | ------------------------------------------ |
| `EndChatMenuButton`         | End Chat                                                 | `af__more_menu_end_chat` | More menu item                           |
| `EndChatTitle`              | End chat?                                                | `af__end_chat_title`     | Confirmation dialog title                |
| `EndChatMessage`            | You can always resume the chat by sending a new message. | `af__end_chat_message`   | Confirmation dialog body                 |
| `EndChatConfirmationButton` | End Chat                                                 | `af__end_chat_confirm`   | Confirmation button                      |
| `EndChatCancelButton`       | Cancel                                                   | `af__end_chat_cancel`    | Cancel button                            |

### More menu

| Value                     | Default text       | String resource                        | Where it appears |
| ------------------------- | ------------------ | -------------------------------------- | ---------------- |
| `DownloadTranscriptButton` | Download Transcript | `af__more_menu_download_transcript`  | More menu item   |
| `MoreMenuViewPrechatForm`  | View Pre Chat Form | `af__more_menu_view_prechat_form`     | More menu item   |
| `MoreMenuClearChat`        | Clear Chat         | `af__more_menu_clear_chat`            | More menu item   |

### Typing, routing, and wait times

| Value                        | Default text                                                                 | String resource                          | Where it appears                                      |
| ---------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------- | ----------------------------------------------------- |
| `TypingIndicatorText`        | `%s is typing`                                                               | `af__typing_indicator`                   | Typing indicator. `%s` is the participant name.      |
| `RoutingWaitResolvedShort`   | `You have been added to a queue.\nWait time is **<1** minute.`               | `af__queue_wait_time_lessthan_minute`    | Queue info when the estimate is 60 seconds or less    |
| `RoutingWaitResolvedMinutes` | `You have been added to a queue.\nWait time is approximately **%s minutes.**` | `af__queue_wait_time`                    | Queue info over 60 seconds. `%s` is estimated minutes. |

### Pre-chat and secure forms

| Value                         | Default text                                                   | String resource                              | Where it appears                                  |
| ----------------------------- | -------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------- |
| `PreChatTitle`                | Pre Chat Form                                                  | `af__prechat_form_title`                     | Pre-chat form title                               |
| `PreChatSubmitButton`         | Submit                                                         | `af__prechat_form_submit`                    | Pre-chat and secure form submit button            |
| `FormCancelTitle`             | Leave page?                                                    | `af__form_cancel_dialog_box_title`           | Secure form exit dialog title                     |
| `FormCancelMessage`           | None of your changes will be saved if you leave the page.      | `af__form_cancel_dialog_box_description`     | Secure form exit dialog body                      |
| `FormCancelGoBackButton`      | Go Back                                                        | `af__form_cancel_dialog_box_back_button_text` | Stay on the form                                 |
| `FormCancelConfirmButton`     | Leave                                                          | `af__form_cancel_dialog_box_cancel_button_text` | Leave and discard changes                       |
| `FormSubmittedText`           | Submitted successfully.                                        | `af__form_submitted_successfully`            | Secure form success state                         |
| `FormSubmissionErrorMessage`  | Something went wrong. Try again.                               | `af__form_submission_error_message`          | Secure form error state                           |
| `FormSubmissionDone`          | Done                                                           | `af__form_done`                              | Secure form done button                           |
| `ActionCancel`                | Cancel                                                         | `af__chat_response_action_cancel`            | Cancel buttons on secure form screens and fields |

### Loading and error screens

| Value              | Default text            | String resource            | Where it appears              |
| ------------------ | ----------------------- | -------------------------- | ----------------------------- |
| `LoadingMessage`   | I'm on my way...        | `af__loading_message`      | Full-screen loading state     |
| `ErrorMessage`     | Refresh and try again.  | `af__loading_error_part2`  | Full-screen error state body  |
| `AlertActionRetry` | Refresh                 | `af__loading_retry_button` | Error-screen retry button     |

### Clear chat

| Value                 | Default text                                                                                                         | String resource             | Where it appears                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------------- | ----------------------------------- |
| `ClearHistoryTitle`   | Clear feed history?                                                                                                  | `af__clear_history_title`   | Confirmation dialog title           |
| `ClearHistoryMessage` | This will permanently clear the current chat history. You will not be able to recover any of the current information in the feed. Are you sure? | `af__clear_history_message` | Confirmation dialog body |
| `ClearHistoryCancel`  | CANCEL                                                                                                               | `af__clear_history_cancel`  | Cancel button                       |
| `ClearHistoryConfirm` | CLEAR HISTORY                                                                                                        | `af__clear_history_confirm` | Confirm button                      |

### Feedback

| Value                  | Default text                                                | String resource                         | Where it appears                         |
| ---------------------- | ----------------------------------------------------------- | --------------------------------------- | ---------------------------------------- |
| `FeedbackModalTitle`   | Feedback                                                    | `af__feedback_modal_title`              | Feedback modal title                     |
| `FeedbackQuestion`     | Why wasn't the message helpful?.                            | `af__feedback_question`                 | Feedback modal question                  |
| `FeedbackToastSuccess` | Thanks for your feedback                                    | `af__feedback_snackbar_message`         | Toast after feedback is submitted        |
| `FeedbackToastError`   | Your feedback can't be sent right now. Please try again.    | `af__feedback_snackbar_error_message`   | Toast when feedback submission fails     |

### Onboarding

| Value                   | Default text                                                                                                                                                                                                                                  | String resource               | Where it appears            |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | --------------------------- |
| `OnboardingTitle`       | You're about to use Agentforce                                                                                                                                                                                                                 | `af__onboarding_title`        | Onboarding title            |
| `OnboardingDescription` | Agentforce is the next generation of Salesforce's AI technology, supercharged with generative AI and a conversational interface. Use Agentforce to create time-saving automations, data insights, personalized text, and more. Then a blank line and the generative-AI accuracy disclaimer. | `af__onboarding_description` | Onboarding body |
| `OnboardingButton`      | Got it                                                                                                                                                                                                                                         | `af__onboarding_button`       | Onboarding confirm button   |

### Show more, launcher, and file errors

| Value                          | Default text                                         | String resource            | Where it appears                                       |
| ------------------------------ | ---------------------------------------------------- | -------------------------- | ------------------------------------------------------ |
| `ShowMore`                     | Show More                                            | `af__show_more`            | Expand control                                         |
| `ShowLess`                     | Show Less                                            | `af__show_less`            | Collapse control                                       |
| `LauncherInputTextPlaceholder` | How can I help?                                      | `af__launcher_input_hint`  | Launcher input field placeholder                       |
| `FileSizeExceeded`             | File size exceeds the maximum allowed size of `%d` MB | `af__file_too_large_error` | Attachment size error. `%d` is the limit in megabytes. |

## Read an override at render time

```kotlin
val theme = LocalAgentforceTheme.current
val name = theme.getDisplayName(AgentforceDisplayNameType.ServiceAIAgentName)
```

The return value is `null` when the SDK default applies.

## See also

- [AgentforceThemeManager](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-theme-manager-android.md) — `getDisplayName(...)`.
- [Custom Icons](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-icon-type-android.md) — the equivalent mechanism for customizable icons.
- [Color Token Reference](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-color-token-reference-android.md) — every customizable color.
