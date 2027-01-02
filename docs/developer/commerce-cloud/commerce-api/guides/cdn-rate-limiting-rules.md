---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adb09e00e40e9623605e9a86523f9af7cfc32bb226d53d5558186dd4a1f34f05
title: eCDN Rate Limiting Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/cdn-rate-limiting-rules.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-rate-limiting-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13b53115c31d61d7723b3b5cded7b85678786c0644c827b91c1b105c2cb9a245
products:
  - B2C Commerce
---
# eCDN Rate Limiting Rules

Use rate limiting rules to specify rate limits for requests that match a particular expression and then perform an action when those rate limits are reached. With rate limiting rules, improve storefront availability by targeting specific traffic patterns and combating threats, such as bots.

This guide provides an overview on the various rate limiting parameters involved, as well as how to use CDN-API to enable these rules in your zones. Also refer to the [FAQ](#rate-limiting-rules-faq) section at the bottom of this page.

## Build a Rate Limiting Rule

The behavior of a rate limiting rule depends on a number of rate limiting parameters:

- Description
- Rule expression
- Characteristics
- Action
- Period
- Requests per period
- Mitigation timeout
- Counting expression (optional)
- Enabled (optional)
- Position (optional)

## Rate Limiting Parameters

### Description

- Usage in API: `description`
- A description of the rate limiting rule.

### Rule Expression

- Usage in API: `expression`
- Defines when to apply the rule. The rule expression is evaluated to either true or false. If the rule expression evaluates to true, then the rule is executed. For rate limiting rules, the rule's action is only applied if the rate limiting criteria is met at that time.
- For supported comparison operators, logical operators, functions, and fields, see [eCDN Rule Expression Fields](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-rule-expression-fields.md).

**important:** **Actions on SLAS login endpoints:** SLAS login is an API surface and cannot serve an interactive challenge. For leaked-credentials matches on SLAS login endpoints, use a rate-limiting rule with the `block` action (HTTP 429) rather than `js_challenge`, `legacy_captcha`, or `managed_challenge`. The rule fires only when a login presents known-leaked credentials, so impact on legitimate traffic is low. A shopper whose valid password appears in a breach corpus is still blocked. Start the rule with the `log` action. While the rule is in log mode, monitor the traffic that matches it and assess whether those requests are safe to block. Then switch to `block`.

### Characteristics

- Usage in API: `characteristics`
- Takes an array of Strings. The characteristics determine how incoming requests are grouped together. Requests with the same values for the defined characteristics are grouped together and share a rate counter.
  - For example, say that _IP_ is used as the rule’s characteristics. If the rate of requests coming from a single IP address exceeds the defined limit, then further requests from that IP address are rate limited. Requests coming from other IP addresses do not share the same rate counter. In other words, the request rate of one IP address does not affect the request rate of other IP addresses.
- The following characteristics are supported:

| Characteristic      | Description                                                                                                                                     | Usage in Characteristics Array |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| IP                  | Groups requests based on the client TCP IP address.                                                                                             | `ip.src`                       |
| IP with NAT support | Uses privacy-preserving techniques to identify unique visitors, including in situations such as requests under NAT sharing the same IP address. | `cf.unique_visitor_id`         |

- Note that you cannot use both _IP with NAT support_ and _IP_ as characteristics of the same rate limiting rule. Therefore, the API usage examples are as follows:

  `"characteristics": ["ip.src"]`

  or

  `"characteristics": ["cf.unique_visitor_id"]`

**note:** Our recommendation is to use _IP with NAT support_. See the [FAQ](#rate-limiting-rules-faq) section for more details.

### Action

- Usage in API: `action`
- The action to perform when the rate limiting criteria is met.
- The following actions are supported: `block`, `log`, `legacy_captcha`, `js_challenge`, or `managed_challenge`
  - See documentation [here](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-custom-rules.md#rule-actions) for more info on each action.

### Period

- Usage in API: `period`
- The period of time to consider when evaluating the request rate.
- The following values are supported: `10`, `60`, `120`, `300`, `600`, or `3600` (in seconds).

### Requests Per Period

- Usage in API: `requestsPerPeriod`
- Any positive integer value. Represents the limit for the number of requests in the specified period of time.

### Mitigation Timeout

- Usage in API: `mitigationTimeout`
- The “timeout” time. Once the rate limiting criteria is met, the rate limiting rule continues to apply the action to further requests matching the rule expression for the period of time defined in this field.
- The following values are supported: `0`, `10`, `60`, `120`, `300`, `600`, `3600`, or `86400` (in seconds).
  - The `mitigationTimeout` value must also be greater than or equal to the defined `period`.
- When the mitigation timeout is set to 0, the rate limiting rule only throttles requests that exceed the configured maximum rate. The chosen action is applied to those excess requests, while requests within the limit are still allowed.
- When the mitigation timeout is set to a value greater than 0, the rate limiting rule enforces the chosen action on all incoming requests for the specified duration immediately after the threshold is exceeded.

### Counting Expression (optional)

- Usage in API: `countingExpression`
- Defines the request criteria, which we want to rate limit. In other words, this parameter defines when to increment the rate counter. The rate counter keeps track of the number of requests per period. When the rate counter exceeds the defined requests per period limit we have set, the rule’s action is executed.
  - If the counting expression is not provided, then the counting expression is the same as the rule expression.
  - The counting expression supports the option to rate limit based on _HTTP response code._ This is not possible when using only the rule expression. The counting expression should be used if you wish to rate limit based on the HTTP response code. Refer to the [FAQ](#rate-limiting-rules-faq) for additional examples of when to use the counting expression.
- The validation for the counting expression is the same as the rule expression, with the addition of the following field:

| Field              | Description                                             | Usage in Counting Expression | Type    | Example                       |
| ------------------ | ------------------------------------------------------- | ---------------------------- | ------- | ----------------------------- |
| HTTP Response Code | Represents the HTTP status code returned to the client. | `http.response.code`         | Integer | ``http.response.code eq `400` |

### Enabled (optional)

- Usage in API: `enabled`
- Whether the rate limiting rule is enabled. Default value is `true`.

### Position (optional)

- Usage in API: `position`
- Providing this parameter inserts the rule at a certain relative position in the ruleset. This parameter may be used when creating or updating a rate limiting rule.

  - We validate that the provided index matches a rule in the current ruleset. If the position is not provided when creating a rate limiting rule, the rule is added to the end of the ruleset by default.

  ```json
  # Places the rule before rule <RULE_ID>

  "position": {
    "before": "<RULE_ID>"
  }

  or

  # Places the rule after rule <RULE_ID>

  "position": {
    "after": "<RULE_ID>"
  }
  ```

## Best Practices

The following section covers common use cases for rate limiting rules. You may use these examples, combine them as needed, and adjust them to your own business needs.

### Enforce Granular Access Control

- Enforce granular access control to resources, including access control based on criteria such as user agent, IP address, host, country, and world region.
- **Example A:** Limit the rate of requests performed by individual user agents.
  - Rule expression: `http.user_agent eq "MobileApp"`
  - Rate: 100 requests / 10 minutes
  - Action: Managed Challenge
- **Example B:** Exclude or include specific IP addresses or ASNs from a rate limiting rule.
  - Rule expression: `http.request.uri.path eq "/status" and http.request.method eq "GET" and not ip.src in { <defined IPs> }`
  - Rate: 10 requests / 1 minute
  - Action: Managed Challenge

### Protect Against Credential Stuffing

- Protect against credential stuffing and account takeover attacks. A typical use case is to protect a login endpoint. You may also create multiple rate limiting rules to define increasing penalties to manage clients making too many requests.
- **Example A:** Protect against too many failed login attempts.
  - Rule expression: `http.host eq "example.com" and http.request.uri.path eq "/login" and http.request.method eq "POST"`
  - Counting expression: `http.request.uri.path eq "/login" and http.request.method eq "POST" and http.response.code in {401 403}`
  - Rate: 5 requests / 1 minute
  - Action: Managed Challenge
- **Example B:** Create another protection layer for if a user were to pass the challenge presented by the rule defined in Example A. If the user exceeds this second threshold, they are blocked from accessing the login page for 10 minutes.
  - Rule expression: `http.host eq "example.com" and http.request.uri.path eq "/login"`
  - Counting expression: `http.request.uri.path eq "/login" and http.request.method eq "POST" and http.response.code in {401 403}`
  - Rate: 20 requests / 10 minutes
  - Action: Block for 10 minutes

### Limiting The Number of Operations

- Limit the number of operations performed by individual clients. Prevent scraping by bots, accessing sensitive data, bulk creation of new accounts, and programmatic buying.
- **Example A:** Prevent content scraping (via query string).
  - Rule expression: `http.request.uri.path eq "/merchant" and http.request.uri.query contains "action=lookup_price"`
  - Rate: 10 requests / 1 minute
  - Action: Managed Challenge
- **Example B:** Limit requests from bots. A general approach to identify traffic from bots is to rate limit requests that trigger a large volume of error response status codes.
  - Rule expression: `http.host eq "example.com"`
  - Counting expression: `http.response.code in {401 403}`
  - Rate: 25 requests / 2 minutes
  - Action: Managed Challenge
- **Example C:** Consider using the `bot_management` fields if your zone has Bot Management entitled.
  - Rule expression: `cf.bot_management.score lt 30 and http.request.uri.query contains "action=delete"`
  - Rate: 20 requests / 5 minutes
  - Action: Block for 1 hour

### Allow Verified Search Crawlers and Detect Leaked Credentials

- Use the `cf.client.bot` and `cf.verified_bot_category` fields to allow verified search-engine crawlers (Googlebot, Bingbot, and so on) through your rules, and to rate limit AI crawlers. Use the `cf.waf.credential_check.*` fields to act on requests that submit leaked credentials.
- **Example A:** Rate limit high-volume login POSTs but allow verified search crawlers through.
  - Rule expression: `(http.request.uri.path contains "/Account-Login" and http.request.method eq "POST" and not cf.client.bot)`
  - Characteristics: `ip.src`
  - Rate: 10 requests / 60 seconds
  - Action: Managed Challenge
- **Example B:** Block all login requests from an IP after it submits credentials that match a known leak. Because the counting expression—not the rule expression—checks for leaked credentials, the block applies to every subsequent login request from that IP, not only the requests that carry leaked credentials.
  - Rule expression: `(http.request.uri.path contains "/Account-Login" and http.request.method eq "POST")`
  - Counting expression: `(cf.waf.credential_check.username_and_password_leaked)`
  - Characteristics: `ip.src`
  - Rate: 1 request / 60 seconds
  - Action: Block

## API Usage

The following sections contain common use cases.

### Create a Rate Limiting Rule

This endpoint creates a rate limiting rule in the specified zone.

- Refer to the _Rate Limiting Parameters_ section above for more information on parameter validation.

**important:** Newly created rules are enabled by default and added to the end of the ruleset unless specified otherwise. A maximum of 50 rate limiting rules is allowed in a single zone.

Use the [B2C CLI](https://developer.salesforce.com/docs/commerce/b2c-commerce/guides/b2c-developer-tooling.md):

```bash
# Required scopes: sfcc.cdn-zones, sfcc.cdn-zones.rw
export SFCC_CLIENT_ID='your-account-manager-client-id'
export SFCC_CLIENT_SECRET='your-account-manager-client-secret'
export SFCC_SHORTCODE='your-short-code'

npx @salesforce/b2c-cli ecdn rate-limit create \
  --tenant-id abcd_stg --zone stg-abcd-example-com.cc-ecdn.net \
  --description "Rate limit form traffic" \
  --expression 'http.request.uri.path eq "/form"' \
  --characteristics cf.unique_visitor_id --action block \
  --period 60 --requests-per-period 10000 --mitigation-timeout 600 \
  --counting-expression 'http.request.uri.path eq "/form" and http.response.code eq 400' \
  --no-enabled --position-before 2c0fc9fa937b11eaa1b71c4d701ab86e
```

Alternatively, use the API:

```sh
curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/rate-limiting/rules" \
--header "Authorization: Bearer $TOKEN" \
--header 'Content-Type: application/json' \
--data '{
    "description": "Rate limit form traffic",
    "expression": "http.request.uri.path eq \"/form\"",
    "characteristics": ["cf.unique_visitor_id"],
    "action": "block",
    "period": 60,
    "requestsPerPeriod": 10000,
    "mitigationTimeout": 600,
    "countingExpression": "http.request.uri.path eq \"/form\" and http.response.code eq 400",
    "enabled": false,
    "position": {
        "before": "2c0fc9fa937b11eaa1b71c4d701ab86e"
    }
}'
```

**Sample Success Response - 201 HttpStatus Code**
Response body contains the rate limiting rule that was created.

```json
{
  "data": {
    "ruleId": "ffffe61cf25e4ec49c34b029ff3060f7",
    "description": "Rate limit form traffic",
    "expression": "http.request.uri.path eq \"/form\"",
    "characteristics": ["cf.unique_visitor_id"],
    "action": "block",
    "period": 60,
    "requestsPerPeriod": 10000,
    "mitigationTimeout": 600,
    "countingExpression": "http.request.uri.path eq \"/form\" and http.response.code eq 400",
    "enabled": false,
    "lastUpdated": "2022-12-14T21:25:22.329194Z"
  }
}
```

### Get All Rate Limiting Rules

This endpoint returns all of the rate limiting rules in the specified zone in order of priority. If no rate limiting rules exist, a 404 Not Found response is returned.

```sh

curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/rate-limiting/rules" \
--header "Authorization: Bearer $TOKEN" \
--header 'Content-Type: application/json'

```

**Sample Success Response - 200 HttpStatus Code**
Response body contains all of the current rate limiting rules in the specified zone.

```json
{
  "data": [
    {
      "ruleId": "ffffe61cf25e4ec49c34b029ff3060f7",
      "description": "Rate limit form traffic",
      "expression": "http.request.uri.path eq \"/form\"",
      "characteristics": ["cf.unique_visitor_id"],
      "action": "block",
      "period": 60,
      "requestsPerPeriod": 10000,
      "mitigationTimeout": 600,
      "countingExpression": "http.request.uri.path eq \"/form\" and http.response.code eq 400",
      "enabled": false,
      "lastUpdated": "2022-12-14T21:25:22.329194Z"
    },
    {
      "ruleId": "2c0fc9fa937b11eaa1b71c4d701ab86e",
      "description": "Rate limit by AS num",
      "expression": "ip.src.asnum eq 12345",
      "characteristics": ["ip.src"],
      "action": "managed_challenge",
      "period": 600,
      "requestsPerPeriod": 1000,
      "enabled": true,
      "lastUpdated": "2022-12-14T21:47:24.323223Z"
    }
  ]
}
```

### Get a Rate Limiting Rule

This endpoint returns the requested rate limiting rule. If the requested rule does not exist, a 404 Not Found response is returned.

```sh

curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/rate-limiting/rules/$RULEID" \
--header "Authorization: Bearer $TOKEN" \
--header 'Content-Type: application/json'

```

**Sample Success Response - 200 HttpStatus Code**
Response body contains the requested rate limiting rule.

```json
{
  "data": {
    "ruleId": "ffffe61cf25e4ec49c34b029ff3060f7",
    "description": "Rate limit form traffic",
    "expression": "http.request.uri.path eq \"/form\"",
    "characteristics": ["cf.unique_visitor_id"],
    "action": "block",
    "period": 60,
    "requestsPerPeriod": 10000,
    "mitigationTimeout": 600,
    "countingExpression": "http.request.uri.path eq \"/form\" and http.response.code eq 400",
    "enabled": false,
    "lastUpdated": "2022-12-14T21:25:22.329194Z"
  }
}
```

### Update a Rate Limiting Rule

This endpoint updates the requested rate limiting rule. If the requested rule does not exist, a 404 Not Found response is returned.

- You must provide at least one rate limiting parameter in the request body.
- In the scenario where you have set the `countingExpression` but wish to remove it (and thus have it default to the rule expression), you must include `"countingExpression": ""` in the request body to reset the value.

```sh
curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/rate-limiting/rules/$RULEID" \
--request 'PATCH' \
--header "Authorization: Bearer $TOKEN" \
--header 'Content-Type: application/json' \
--data '{
    "description": "Log verified bot traffic to form",
    "expression": "http.request.uri.path eq \"/form\" and cf.bot_management.verified_bot",
    "characteristics": ["cf.unique_visitor_id"],
    "action": "log",
    "period": 10,
    "requestsPerPeriod": 500,
    "mitigationTimeout": 60,
    "countingExpression": "",
    "enabled": true,
    "position": {
        "after": "2c0fc9fa937b11eaa1b71c4d701ab86e"
    }
}'
```

**Sample Success Response - 200 HttpStatus Code**
Response body contains the requested rate limiting rule.

```json
{
  "data": {
    "ruleId": "ffffe61cf25e4ec49c34b029ff3060f7",
    "description": "Log verified bot traffic to form",
    "expression": "http.request.uri.path eq \"/form\" and cf.bot_management.verified_bot",
    "characteristics": ["cf.unique_visitor_id"],
    "action": "log",
    "period": 10,
    "requestsPerPeriod": 500,
    "mitigationTimeout": 60,
    "enabled": true,
    "lastUpdated": "2022-12-14T21:25:22.329194Z"
  }
}
```

### Delete a Rate Limiting Rule

This endpoint deletes the requested rate limiting rule. If the requested rule does not exist, a 404 Not Found response is returned.

```sh

curl "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/rate-limiting/rules/$RULEID" \
--request 'DELETE' \
--header "Authorization: Bearer $TOKEN" \
--header 'Content-Type: application/json'

```

**Sample Success Response - 204 HttpStatus Code (No Content)**

## Rate Limiting Rules FAQ

- **How does the counting expression differ from the rule expression?**
  - The rule expression defines when to _evaluate_ the rate limiting rule. If a request matches the rule expression, then the rate limiting rule is evaluated. When we evaluate a rate limiting rule, we check if the rate counter exceeds the defined requests per period. If so, then the rule’s action is applied.
  - The counting expression defines _the kind of requests_ we want to rate limit. If a request matches the counting expression, then the rate counter is incremented. The counter keeps tracks of how many requests have met the rate limiting criteria.
- **When should I use the counting expression?**
  - In most use cases, you do not need to provide the counting expression as it is sufficient to have the counting expression be the same as the rule expression.
    - **Example A:** Rate limit high traffic going to a particular path. If the number of requests surpasses 10,000 requests in 1 minute, then block further requests to that path for 10 minutes.
      - Rule expression: `http.request.uri.path eq "/path"`
      - Counting expression (by default): `http.request.uri.path eq "/path"`
      - Rate: 10000 requests / 1 minute
      - Action: Block for 10 minutes
  - In some cases, we want to rate limit based on the HTTP response code. For these use cases, you must provide the counting expression as it offers the additional response code field. Rate limiting based on HTTP response code is not possible when using only the rule expression.
    - **Example B:** Prevent automated actors from overloading a form with malicious traffic by presenting them with a managed challenge. Rate limit traffic going to a particular form **that returns a 400 response code**.
      - Rule expression: `http.request.uri.path eq "/form"`
      - Counting expression: `http.request.uri.path eq "/form" and http.response.code eq 400`
      - Rate: 15 requests / 5 minutes
      - Action: Managed Challenge
  - Another example for where you may want the counting expression to differ from the rule expression is the following:
    - **Example C:** Protect a login endpoint from malicious actors. Once a user makes 15 bad login requests in 10 minutes, block them from visiting the _entire_ site for 1 hour.
      - Rule expression: `http.host eq "example.com"`
      - Counting expression: `http.request.uri.path eq "/login" and http.request.method eq "POST" and http.response.code in {401 403}`
      - Rate: 15 requests / 10 minutes
      - Action: Block for 1 hour
- **How do the characteristics work?**
  - Separate rate counters are kept for each value combination of the defined rule characteristics. In other words, the characteristics determine how incoming requests are grouped together.
    - Consider a rule configured with the following characteristics:
      - IP address
      - HTTP header `x-api-key`
    - In this case, two incoming requests with the same value for the HTTP header `X-API-Key` but _different_ IP addresses are counted separately, since the value combination is different. Additionally, counters are not shared across data centers.
  - Note that CDN-API currently only accepts _IP_ or _IP with NAT support_ as characteristics, and that these two characteristics cannot be used in the same rate limiting rule. Therefore, the usage example presented above is not relevant at this time, but serves as example to help understand how characteristics work.
- **Why is it recommended to use IP with NAT support?**
  - We recommend using IP with NAT support because it is able to identify unique visitors even in situations where requests may come into the eCDN under the same IP address.
  - **Using IP with NAT support is necessary for customers who have stacked eCDN configurations.** This is because requests route through the stacked provider before hitting the eCDN. Using IP with NAT support ensures that each unique visitor is properly identified and that the stacked provider source IPs are not rate limited.
- **Why does rule order matter?**
  - Rate limiting rules are evaluated in the order they are returned in the response body, starting with the first rule listed. To update the priority of a particular rule, you may use the PATCH endpoint and provide the `position` parameter in the request body.
  - If a request meets the rate limiting criteria and triggers the rate limiting rule to be executed, the rule’s action is executed and _no other rate limiting rules are evaluated for that particular request_. When the next request comes in, rule evaluation starts back at the top of the ruleset.
- **How do I construct the rule expression?**
  - See the documentation [here](https://developers.cloudflare.com/ruleset-engine/rules-language/expressions/) for more information regarding constructing rule expressions.
- **How do I use a particular field in the rule expression?**
  - See the documentation [here](https://developers.cloudflare.com/ruleset-engine/rules-language/fields) for more information on a particular field’s usage.
