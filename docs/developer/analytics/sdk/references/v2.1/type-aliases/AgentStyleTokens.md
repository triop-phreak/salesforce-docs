---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f748304fb0acd3ce37789ad387323bf8d98f22fe5048093907e4032908c731e0
title: "Type Alias: AgentStyleTokens"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/AgentStyleTokens.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/AgentStyleTokens.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b33742790908b3f6c7afad8d60dada81af8d91b15a5d929879a840a3006560a
products:
  - Tableau Next
---
# Type Alias: AgentStyleTokens

> **AgentStyleTokens**: `object`

The style tokens for theming the `AnalyticsAgent` UI.
Each key maps to an internal CSS custom property applied on the agent container.
All tokens are optional — only include the ones you want to override.

## Type declaration

### containerBackground?

> `optional` **containerBackground**: `string`

The background color or gradient for the agent container. For example, `"#faf5ff"`, `"linear-gradient(135deg, #a, #b)"`

### headerBackground?

> `optional` **headerBackground**: `string`

The background color or gradient for the header. For example, `"#ede9fe"`, `"linear-gradient(...)"`

### headerBlockFontFamily?

> `optional` **headerBlockFontFamily**: `string`

The font family for the header block. For example, `'"Inter", "SF Pro Display", system-ui, sans-serif'`

### headerBlockTextColor?

> `optional` **headerBlockTextColor**: `string`

The text color for the header block. For example, `"#5b21b6"`

### hideMessageActions?

> `optional` **hideMessageActions**: `string`

Hides the message action buttons when set to `"none"`.
Omit this property entirely to keep the default visible behavior.
Any value assigned overrides the default display, so only include this token when you want to hide actions.

### inboundMessageTextColor?

> `optional` **inboundMessageTextColor**: `string`

The text color for inbound (agent) messages. For example, `"#3b0764"`

### messageBlockInboundBackgroundColor?

> `optional` **messageBlockInboundBackgroundColor**: `string`

The background color for inbound message blocks. For example, `"#ede9fe"`

### messageBlockInboundTextAlign?

> `optional` **messageBlockInboundTextAlign**: `string`

The text alignment for inbound message blocks. For example, `"left"`, `"center"`, `"right"`

### messageBlockInboundTextColor?

> `optional` **messageBlockInboundTextColor**: `string`

The text color for inbound message blocks. For example, `"#3b0764"`

### messageBlockOutboundBackgroundColor?

> `optional` **messageBlockOutboundBackgroundColor**: `string`

The background color for outbound message blocks. For example, `"#7c3aed"`

### messageBlockOutboundMarginLeft?

> `optional` **messageBlockOutboundMarginLeft**: `string`

The left margin for outbound message blocks. For example, `"auto"`, `"20px"`

### messageBlockOutboundTextAlign?

> `optional` **messageBlockOutboundTextAlign**: `string`

The text alignment for outbound message blocks. For example, `"left"`, `"center"`, `"right"`

### messageBlockOutboundTextColor?

> `optional` **messageBlockOutboundTextColor**: `string`

The text color for outbound (user) message blocks. For example, `"#ffffff"`

### messageBlockPadding?

> `optional` **messageBlockPadding**: `string`

The padding inside message blocks. For example, `"14px 18px"`

### messageFontFamily?

> `optional` **messageFontFamily**: `string`

The font family for message body text. For example, `'"Inter", "SF Pro Text", system-ui, sans-serif'`

### messageInputErrorTextColor?

> `optional` **messageInputErrorTextColor**: `string`

The error text color for the message input. For example, `"#dc2626"`

### messageInputFooterBorderColor?

> `optional` **messageInputFooterBorderColor**: `string`

The border color for the message input footer. For example, `"#c4b5fd"`

### messageInputFooterBorderFocusColor?

> `optional` **messageInputFooterBorderFocusColor**: `string`

The border color for the message input footer when focused. For example, `"#8b5cf6"`

### messageInputFooterSendButton?

> `optional` **messageInputFooterSendButton**: `string`

The color for the send button. For example, `"#ec4899"`

### messageInputFooterSendButtonHoverColor?

> `optional` **messageInputFooterSendButtonHoverColor**: `string`

The hover color for the send button. For example, `"#f472b6"`

### messageInputPlaceholderTextColor?

> `optional` **messageInputPlaceholderTextColor**: `string`

The placeholder text color for the message input. For example, `"#c084fc"`

### messageInputSendButtonDisabledColor?

> `optional` **messageInputSendButtonDisabledColor**: `string`

The color for the disabled send button. For example, `"#f9a8d4"`

### messageInputTextBackgroundColor?

> `optional` **messageInputTextBackgroundColor**: `string`

The background color for the message input field. For example, `"#faf5ff"`

### messageInputTextColor?

> `optional` **messageInputTextColor**: `string`

The text color for the message input field. For example, `"#3b0764"`

### welcomeBlockFontFamily?

> `optional` **welcomeBlockFontFamily**: `string`

The font family for the welcome block. For example, `'"Inter", "SF Pro Display", system-ui, sans-serif'`

### welcomeBlockFontSize?

> `optional` **welcomeBlockFontSize**: `string`

The font size for the welcome block. For example, `"26px"`, `"1.2rem"`

### welcomeBlockFontWeight?

> `optional` **welcomeBlockFontWeight**: `string`

The font weight for the welcome block. For example, `"bold"`, `"600"`

### welcomeBlockLetterSpacing?

> `optional` **welcomeBlockLetterSpacing**: `string`

The letter spacing for the welcome block. For example, `"-0.01em"`

### welcomeBlockLineHeight?

> `optional` **welcomeBlockLineHeight**: `string`

The line height for the welcome block. For example, `"1.4"`, `"24px"`

### welcomeBlockTextColor?

> `optional` **welcomeBlockTextColor**: `string`

The text color for the welcome block. For example, `"#4c1d95"`

### welcomeBlockTextContainerWidth?

> `optional` **welcomeBlockTextContainerWidth**: `string`

The width of the welcome block text container. For example, `"85%"`, `"300px"`

## Example

```typescript
import type {AgentStyleTokens} from '@salesforce/analytics-embedding-sdk';

const styleTokens: AgentStyleTokens = {
    containerBackground: '#faf5ff',
    headerBackground: '#ede9fe',
    headerBlockTextColor: '#5b21b6',
    messageBlockInboundBackgroundColor: '#ede9fe',
    messageBlockOutboundBackgroundColor: '#7c3aed',
    messageBlockOutboundTextColor: '#ffffff',
    messageInputFooterSendButton: '#ec4899'
};
```
