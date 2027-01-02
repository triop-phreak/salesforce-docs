---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4ee6dc94baee0cb0caf9b1059fcf1fb1e8715d18475a263daef564faaf8e078
title: Manage Shopper Tracking Preferences
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/slas-tracking-preferences.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/slas-tracking-preferences.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d777f957aacac2f63703d7fe22b4ac5484b0b138665cf88822ec44b4b61eb1cb
products:
  - B2C Commerce
---
# Manage Shopper Tracking Preferences

In compliance with Salesforce’s core value of trust and respecting user privacy, the B2C Commerce platform offers a comprehensive mechanism for shoppers to control tracking preferences. Our Do Not Track (DNT) support provides compliance with local laws while giving shoppers control over how their data is used. Developers can seamlessly incorporate tracking preferences into their applications and respect shoppers’ choices.

**tip:** Only existing customers can access some of the links on this page. Visit [Salesforce Commerce Cloud GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html) for information about how to get access to the repositories.


With SCAPI, when you get a SLAS token using [getAccessToken](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth?meta=getAccessToken), you specify a tracking preference. The tracking preference is respected for all requests using that token.

## User Activity Tracking

When you get an access token for a shopper, provide the query parameter `dnt=true` to disable tracking. When a shopper opts out of tracking, the shopper's activity is no longer utilized to enhance strategy recommendations, and analytics tracking is disabled for services such as recently viewed and real-time personalized recommendations. For additional details, refer to B2C Commerce [Do Not Track Impact](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_dnt_feature_impact.htm&type=5) and [Set Privacy Preferences for B2C Commerce.](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_privacy_preferences.htm&type=5)

SCAPI provides the following capabilities for managing user tracking preferences:

- SLAS JWTs include the DNT claim, which, by default, is set to:
  - 0 (tracking is enabled) for all requests except Trusted Agent on Behalf (TAOB). When `dnt=false` is provided, then the JWT contains the claim `dnt:0`.
  - 1 (tracking is disabled) for TAOB requests. When `dnt=true` is provided, then the JWT contains the claim `dnt:1`.
- SCAPI responses include a DNT HTTP response header reflecting the shopper's preference that was passed: `dnt:1` (disable tracking) or `dnt:0` (enable tracking).
- Tracking preferences are stored, so refreshing returns the same information unless you change the preference.
- If a shopper changes their tracking preference, use their refresh token to request a new token, and pass the new preference.
- For hooks and custom APIs, use session.isTrackingAllowed() to respect shoppers’ tracking preferences. For details, see the [B2C Commerce Script API Documentation.](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/upcoming/scriptapi/html/api/class_dw_system_Session.html#dw_system_Session_isTrackingAllowed_DetailAnchor)

**note:** Allow tracking by default to maximize the quality of CommerceCloud report data. When tracking is disabled, personal identifiable information (PII) is stripped from collected data, which removes those records from appearing in select reports and dashboards.

## Set DNT Preference

To opt out of tracking, provide `dnt=true`:

```bash
RESPONSE=$(
    curl "$BASE_AUTH/oauth2/token" \
        -sS --fail-with-body \
        -u "$CLIENT:$SECRET" \
        -d "dnt=true" \
        -d "channel_id=$SITE" \
        -d 'grant_type=client_credentials'
)
TOKEN=$(echo $RESPONSE | jq -r '.access_token')

# DNT preference is included in the JWT:
echo $TOKEN | jq -rR 'split(".") | .[1] | @base64d | fromjson | {dnt}'
REFRESH=$(echo $RESPONSE | jq -r '.refresh_token')

# DNT preferences are stored, so using the refresh token without providing
# a new preference returns whatever was previously chosen:
RESPONSE=$(
    curl "$BASE_AUTH/oauth2/token" \
        -sS --fail-with-body \
        -u "$CLIENT:$SECRET" \
        -d 'grant_type=refresh_token' \
        -d "refresh_token=$REFRESH"
)
TOKEN=$(echo $RESPONSE | jq -r '.access_token')
echo $TOKEN | jq -rR 'split(".") | .[1] | @base64d | fromjson | {dnt}'
```

## Integrate with Custom APIs

With custom APIs and hooks, use an external tracking service for orders and pass DNT preferences:

- Use session.isTrackingAllowed().
- Make sure that the DNT setting is passed on to third-party integrations or analytics components when making calls.

```javascript
// dw.ocapi.shop.order.afterPOST
exports.afterPOST = function (order) {
  if (session.isTrackingAllowed()) {
    sendAnalyticsToExternalTrackingService();
  }
};
```

```text
window.addEventListener('load', function() {
	const accessToken = getAccessToken();
	const isTrackingAllowed = getTrackingFromAccessToken(accessToken);

	if (isTrackingAllowed) {
		const currentPageUrl = window.location.href;
		trackPageView(currentPageUrl);
	}
});
```

## Additional Notes

- B2C Commerce [Privacy settings](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_privacy_preferences.htm&type=5) only impact controller behavior, not SCAPI behavior.
- You can use Business Manager to change the default tracking behavior in [Controllers.](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-working-with-controllers.html?q=controllers) For additional details, refer to B2C Commerce [Do Not Track Impact](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_dnt_feature_impact.htm&type=5) and [Set Privacy Preferences for B2C Commerce.](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_privacy_preferences.htm&type=5)
