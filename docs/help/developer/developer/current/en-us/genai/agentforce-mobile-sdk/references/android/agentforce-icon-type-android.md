---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd94f50f960c9b4c52870b8dc73a1741f211226dc011c1fcf8f42de91b95bb7a
title: Custom Icons
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/android/agentforce-icon-type-android.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-icon-type-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f2ed87d02fd3065b8d0470b0e12f8b0a9e609c8bd7dc9028923b74f5c90df0e
products:
  - Agentforce
---
# Custom Icons

`enum class AgentforceIconType`

Enumerates every icon in the Agentforce SDK UI that your app can replace. Use these values as keys in the `icons` map, with an `AgentforceIcon` as the value.

All theming types live in the package `com.salesforce.android.agentforcesdk.components.theme`.

## Replace an icon

```kotlin
import com.salesforce.android.agentforcesdk.components.theme.AgentforceIcon
import com.salesforce.android.agentforcesdk.components.theme.AgentforceIconType
import com.salesforce.android.agentforcesdk.components.theme.AgentforceThemeOverrides

val overrides = AgentforceThemeOverrides(
    icons = mapOf(
        AgentforceIconType.ActionSend to AgentforceIcon(mySendPainter),
        AgentforceIconType.StatusError to AgentforceIcon(light = myErrorLight, dark = myErrorDark),
    )
)
```

Any slot you leave out keeps the SDK's built-in drawable.

## AgentforceIcon

`data class AgentforceIcon(val light: Painter, val dark: Painter)`

| Member       | Signature                                                                    | Description                                                                                         |
| ------------ | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `light`      | `Painter`                                                                    | Image used in light mode.                                                                           |
| `dark`       | `Painter`                                                                    | Image used in dark mode.                                                                            |
| `painterFor` | `fun painterFor(isDarkMode: Boolean): Painter`                               | Returns the variant for the current theme.                                                          |
| `invoke`     | `operator fun invoke(light: Painter? = null, dark: Painter? = null): AgentforceIcon` | Companion factory. At least one variant is required; a missing variant reuses the supplied one. |

```kotlin
AgentforceIcon(myPainter)
AgentforceIcon(light = myLightPainter)
AgentforceIcon(dark = myDarkPainter)
AgentforceIcon(light = myLightPainter, dark = myDarkPainter)
```

The factory throws `IllegalArgumentException` if both variants are `null`. Because one supplied variant is reused for the other theme, a custom icon never falls back to the SDK default for the missing mode.

## Tinting

Most icons are recolored by the SDK using a color token, listed for each value below. Tinted icons use the Compose `Icon` composable, which replaces the glyph's own colors with the tint. Supply a single-color glyph, or set the tint token to `Color.Unspecified` to keep the icon's original colors. Untinted icons render with their original colors.

`AiAgent` and `HumanAgent` are exceptions. Their avatars use `Image` and a color filter, so a custom icon renders with its original colors. The listed tokens still tint the default SDK glyph. The pre-chat avatar uses `Icon` and tints custom icons normally.

## Values

There are 23 icon slots. **Default drawable** is the SDK resource used when you don't override the slot.

### Agent avatars

| Value        | Default drawable             | Tinted                                | Tint token                                                                                                                                                        | Where it appears                                                   |
| ------------ | ---------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `AiAgent`    | `af_sdk_launcher_icon`       | Custom: no. Default glyph: yes.       | `AgentAvatarIconTint`, `LauncherIconTint`, `LauncherIconTileTint`, `AuraAvatarIconTint`, and `PreChatFormAvatarIconTint`                                           | AI agent avatar across chat, launcher, aura, and pre-chat form     |
| `HumanAgent` | `af_sdk_live_agent_avatar`   | Custom: no. Default glyph: yes.       | `AgentAvatarLiveIconTint`                                                                                                                                          | Live human agent avatar in the chat feed                           |

### Actions

| Value               | Default drawable                   | Tinted | Tint token                                                    | Where it appears                                  |
| ------------------- | ---------------------------------- | ------ | ------------------------------------------------------------- | ------------------------------------------------- |
| `ActionAttachFile`  | `af_sdk_slds_utility_open_folder`  | Yes    | `ModalSheetItemIconTint`                                      | Attachment menu, upload file                      |
| `ActionAttachPhoto` | `af_sdk_slds_utility_image`        | Yes    | `ModalSheetItemIconTint`                                      | Attachment menu, photo library                    |
| `ActionTakePhoto`   | `af_sdk_slds_utility_photo`        | Yes    | `ModalSheetItemIconTint`                                      | Attachment menu, take photo                       |
| `ActionSend`        | `af_sdk_send`                      | Yes    | `SendButtonIconTint`                                          | Send button in the input bar                      |
| `ActionDownload`    | `af_sdk_download_icon`             | Yes    | `ModalSheetItemIconTint` in the menu; `Accent1` in PDF viewer | Download transcript and save PDF                  |
| `ActionDelete`      | `af_sdk_slds_utility_close`        | Yes    | `AttachmentRemoveButtonTint`                                  | Remove image preview in the input bar             |

### UI elements, status, and state

| Value           | Default drawable          | Tinted                                                   | Tint token                                                                              | Where it appears                                  |
| --------------- | ------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `UiAdd`         | `af_sdk_slds_action_new`  | Yes                                                      | `InputBarIconTint`                                                                      | Multi-modal input action menu button              |
| `UiOptionsMenu` | `af_sdk_more_vertical`    | Yes                                                      | `TitleBarIconTint`                                                                      | More menu button in the title bar                 |
| `StatusError`   | `af_sdk_error`            | No                                                       | —                                                                                       | Inline chat response error                        |
| `StatusFailed`  | `af_sdk_send_error`       | Yes                                                      | `UserMessageErrorColor`                                                                 | Failed-send indicator on a user message           |
| `StatusWarning` | `af_sdk_warning`          | Yes, except where the toxicity block renders it untinted | `AudioAttachmentErrorColor`; `OnSurface2` at 60% alpha for image attachment placeholder | Attachments, audio errors, and toxicity warning   |

### Menu and navigation

| Value            | Default drawable           | Tinted | Tint token                    | Where it appears                         |
| ---------------- | -------------------------- | ------ | ----------------------------- | ---------------------------------------- |
| `IconForm`       | `af_sdk_form_icon`         | Yes    | `ModalSheetItemIconTint`      | More menu, view pre-chat form            |
| `IconClearChat`  | `af_sdk_reset_chat`        | Yes    | `ModalSheetItemIconTint`      | More menu, clear chat                    |
| `IconSecureForm` | `af_sdk_secure_form_icon`  | Yes    | `SecureFormLinkIconTint`      | Secure form link                         |
| `IconWebLink`    | `af_sdk_http_icon`         | Yes    | `WebLinkFaviconTint`          | Web link chip                            |
| `IconPDF`        | `af_sdk_slds_doctype_pdf`  | No     | —                             | PDF error placeholder                    |

`IconPDF` appears only when a PDF preview fails. Normal PDF display renders the first-page bitmap, and the file-attachment chip uses the raw drawable; neither is customizable through this slot.

### Message interaction and miscellaneous

| Value                  | Default drawable            | Tinted | Tint token                                                                                                                       | Where it appears                    |
| ---------------------- | --------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `IconCopy`             | `af_sdk_message_copy`       | Yes    | `MessageActionIconInactiveTint`                                                                                                  | Copy button under a message         |
| `IconFeedbackPositive` | `af_sdk_message_like`       | Yes    | `MessageActionIconActiveTint` when selected; `MessageActionIconInactiveTint` otherwise                                           | Thumbs-up button under a message    |
| `IconFeedbackNegative` | `af_sdk_message_dislike`    | Yes    | `MessageActionIconActiveTint` when selected; `MessageActionIconInactiveTint` otherwise                                           | Thumbs-down button under a message  |
| `IconImagePlaceholder` | `af_sdk_slds_utility_image` | Yes    | `CarouselPlaceholderTint` in a carousel; `RichLinkPlaceholderTint` in a rich link                                                | Placeholder while an image loads    |
| `IconClose`            | `af_sdk_close`              | Yes    | `TitleBarIconTint`, `ModalSheetItemIconTint`, `ToastErrorForeground`, or `MediaViewerCloseIconTint`, depending on the component | Dismiss controls                    |

## Read an override at render time

```kotlin
val theme = LocalAgentforceTheme.current
val icon = theme.getIcon(AgentforceIconType.ActionSend)
```

The return value is `null` when the SDK default applies.

## See also

- [AgentforceThemeManager](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-theme-manager-android.md) — `getIcon(...)`.
- [AgentforceColors](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-colors-android.md) — tint tokens and `Color.Unspecified`.
- [Display Names](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-display-name-type-android.md) — the equivalent mechanism for customizable strings.
