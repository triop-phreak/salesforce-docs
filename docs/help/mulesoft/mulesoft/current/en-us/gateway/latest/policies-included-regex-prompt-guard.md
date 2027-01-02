---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d92245757fdca3b1ba1a180cac315baaa90737f53f1cf138fa31c0703116f6b3
title: Regex Prompt Guard Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-included-regex-prompt-guard.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-included-regex-prompt-guard
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7d861a2eaae467645db9ca6e3611fdbd05a7e2f839ee52d02ae1e51aba6feb6d
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
keywords: api gateway, flex gateway, gateway, policy, llm, prompt guard, regex, prompt injection
---

# Regex Prompt Guard Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>Regex Prompt Guard</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Blocks LLM requests that match deny-list regex patterns</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>LLM</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.11.4</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/regex-prompt-guard-policy-release-notes">Regex Prompt Guard Policy</a></p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td><p>403 - Forbidden: Request blocked because prompt content matched one or more denied patterns</p></td></tr></tbody></table>

## Summary

> [!NOTE] This policy supports OpenAI and Anthropic input formats.

The Regex Prompt Guard policy scans LLM prompts and blocks requests when prompt content matches
regex deny-list patterns.

The policy uses the Rust [regex crate](https://crates.io/crates/regex) which supports RE2-style
expressions to guarantee linear-time matching and eliminate the backtracking risk.

For example, you can use the policy to block attacks such as:

- Prompt injection

- Jailbreak attempts

- SQL injection patterns

- HTML script injection

## Payload Handling

The Regex Prompt Guard policy processes only requests. Responses pass through unchanged.

The policy buffers the full body of `POST` requests with a JSON body in a supported LLM format so it
can match the prompt against the deny patterns. Other requests pass through without scanning.

Buffered payloads count toward the Omni Gateway payload limit, which is 1 MB by default. To change
the limit on a self-managed Omni Gateway, set the `FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES`
environment variable. In Connected Mode, you can also set **Global connection buffer limit** in
Runtime Manager. For more information, see
[Configure Global and Routing Settings in Runtime Manager](https://docs.mulesoft.com/gateway/latest/conn-env-variables#runtime-manager-global-routing).
For more information about the limit, see
[Omni Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/latest/review-prerequisites#limits).

## Configure Policy Parameters

### Omni Gateway Local Mode

The Regex Prompt Guard policy isn’t supported in Local Mode.

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Element</th><th>Required</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>Pattern Name</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Human-readable pattern name. The policy includes this value in the blocked-response details.</p></div></div></td></tr><tr><td><div><div><p>Regex Pattern</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>RE2-style regex expression used to match prompt content. Use <code>(?i)</code> for case-insensitive matching. See the Summary section for supported and unsupported regex features.</p></div></div></td></tr></tbody></table>

## Response on Block

When a request is blocked, the policy returns a response body containing the matched deny patterns:

```json
{
  "error": "Request blocked - content matches denied pattern",
  "matched_patterns": ["prompt-injection"]
}
```

## Regex Support

The Regex Prompt Guard Policy uses the Rust [regex crate](https://crates.io/crates/regex) which
supports RE2-style expressions to guarantee linear-time matching and eliminate the backtracking
risk. This ensures that customer-supplied regex patterns can’t negatively impact gateway performance
or availability.

The Regex Prompt Guard policy doesn’t support Perl Compatible Regular Expressions (PCRE), but
supports these PCRE features:

- Standard character classes

- Alternation

- Grouping

- Greedy or lazy quantifiers

- Anchors

- Inline flags, such as `(?i)`, for case-insensitivity.

These PCRE-specific features aren’t supported:

- Lookaround assertions: `(?=…​)`, `(?!…​)`, `(?⇐…​)`, `(?<!…​)`

- Backreferences: `\1`, `\2`, `(?P=name)`

- Recursive or subroutine calls: `(?R)`, `(?1)`

- Possessive quantifiers: ``a*`, `a+``

- Special constructs: `\G`, `\K`, and conditional patterns `(?(1)yes|no)`

## See Also

- [Create and Manage Model Proxies](https://docs.mulesoft.com/agent-fabric/model-proxy) - Overview of model proxies and
  routing

- [LLM Token Based Rate Limit Policy](https://docs.mulesoft.com/gateway/latest/policies-included-llm-token-rate-limit) - Token-based rate
  limiting for model proxies
