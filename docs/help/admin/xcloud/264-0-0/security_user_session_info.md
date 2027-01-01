---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53cb0ff82e0d6ae58dd7feaad5c3e2e2c851e32250905a75ddfd74291eef6111
title: View User Session Information on the Session Management Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_user_session_info.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_user_session_info.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 311b8dff8e4cdc5e391ffa94e306d3470b607dd6eb05320c23d114eb93482bfd
description: Monitor and protect Salesforce by reviewing active sessions and session details on the Session Management page in Setup. You can create custom list views, view details about a user associated with a specific session, and easily end suspicious sessions. Salesforce admins can view all active user sessions, and non-admins see only their sessions.
products:
  - Security
release: "264"
---
# View User Session Information on the Session Management Page

Monitor and protect Salesforce by reviewing active sessions and session details on the Session Management page in Setup. You can create custom list views, view details about a user associated with a specific session, and easily end suspicious sessions. Salesforce admins can view all active user sessions, and non-admins see only their sessions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

To access user session information, from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Session Management**. The page shows all active sessions, including sessions that are associated with JWT-based access tokens.

When you manually end a user’s session by clicking the **Remove** button, the user must log in again to the organization.

For most Salesforce services, ending the session immediately revokes the associated access token. For some services, it can take up to 30 minutes before the associated token is revoked.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note If your org has a login flow with a concurrent user limit of 1, then instruct the user to wait a few minutes before attempting to log in again. The system needs time to periodically clear obsolete session records from memory.

Salesforce issues a session cookie to record encrypted authentication information for the duration of a specific session. The session cookie doesn't include the user's username or password. Salesforce doesn't use cookies to store other confidential user and session information, but instead implements more advanced security methods based on dynamic data and encoded session IDs.

This table contains information about the fields that you can view on this page. Because of the nature of geolocation technology, the accuracy of geolocation fields, for example, country, city, or postal code, can vary.

 
| Field | Description |
| --- | --- |
| City | The city where the user’s IP address is physically located. This value isn’t localized. |
| Country | The country where the user’s IP address is physically located. This value isn’t localized. |
| Country Code | The ISO 3166 code for the country where the user’s IP address is physically located. This value isn’t localized. For more information, see [Country Codes - ISO 3166](http://www.iso.org/iso/country_codes.htm). |
| Created | The date and timestamp of when the session began. |
| Latitude | The latitude where the user’s IP address is physically located. |
| Location | The approximate location of the IP address from where the user logged in. To show more geographic information, such as approximate city and postal code, create a custom view to include those fields. This value isn’t localized. |
| Longitude | The longitude where the user’s IP address is physically located. |
| Login Type | The type of login associated with the session. Some login types include Application, SAML, and Portal. |
| Parent Session ID | If a session has a parent, this ID is the parent’s unique ID. |
| Postal Code | The postal code where the user’s IP address is physically located. This value isn’t localized. |
| Session ID | The unique ID for the session. |
| Session Type | The type of session the user is logged in to. For example, common ones are UI, Content, API, and Visualforce. |
| Source IP | The IP address associated with the session. |
| Subdivision | The name of the subdivision where the user’s IP address is physically located. This value isn’t localized. |
| User Type | The profile type associated with the session. |
| Username | The username used when logged in to the session. To view the user’s profile page, click the username. |
| Updated | The date and timestamp of the last session update due to activity. For example, during a UI session, users make frequent changes to records and other data as they work. With each change, both the Updated and Valid Until date and timestamps are refreshed. |
| Valid Until | If you don’t end the session manually, the date and timestamp of when the session automatically expires. |

#### See Also

- [User Session Types](https://help.salesforce.com/s/articleView?id=xcloud.security_session_types.htm&release=264.0.0&type=5 "Learn about the session types in the User Session Information page to help you monitor and protect your org.")