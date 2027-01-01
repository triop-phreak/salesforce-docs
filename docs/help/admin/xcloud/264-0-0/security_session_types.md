---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 604bd68ccba0ed4903c3d822d5031dce588971dde428498f6a7e4c9012318fa5
title: User Session Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_session_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_session_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c57738fdc958859e226559bcdeb4ae6c441c091f861f6c3f38c35448be57474b
description: Learn about the session types in the User Session Information page to help you monitor and protect your org.
products:
  - Security
release: "264"
---
# User Session Types

Learn about the session types in the User Session Information page to help you monitor and protect your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

You can view the session type for a specific user on the User Session Information page. To access the page from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Session Management**.

Session types indicate the type of session a user is using to access your org. Session types can be persistent or temporary. You can access them by using the user interface, API, or other methods, such as an OAuth authentication process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

 
| Session Type | Description |
| --- | --- |
| API | Created when accessing an org through the API. |
| APIOnlyUser | Created to enable a password reset in the user interface for API-only users. |
| Aura | Created for access to Lightning Experience functionality. |
| ChatterNetworks | Created when using Chatter Networks or Chatter Sites. |
| ChatterNetworksAPIOnly | Created when using the Chatter Networks or Chatter Sites API. |
| ChatterNetworksAPIOnlyOAuth | Created when approving OAuth access by a Chatter Sites user. |
| Content | Created when serving user-uploaded content. |
| DataDownloadOnly | A session that allows users to download data when their org status is Locked, Suspended, or Hold. You can’t create this session manually. |
| LightningContainerComponent | Created for use with Lightning container components. |
| LivePreview | Created to use the live preview functionality in Experience Builder. |
| Node | Created for NodeJS access. |
| OauthApprovalUI | A session that allows access only to the OAuth approval page. |
| Oauth2 | Created using OAuth flows. For example, if you use OAuth authentication for a connected app, this type of session is created. |
| SamlOauthApprovalUi | Created when approving OAuth access during a SAML flow. |
| SiteStudio | Created when using the Experience Builder user interface. |
| SitePreview | Initiated when an internal canvas app is invoked. |
| STREAMING\_API | Created for use by the streaming API. |
| SubstituteUser | Created when one user logs in as another user. For example, if an administrator logs in as another user, a SubstituteUser session is created. |
| UI | Created for access to the Salesforce Classic UI or the Lightning Experience UI. Represents the core session for a login to the user interface. |
| UnspecifiedType | Created by an internal process. |
| UserSite | Initiated when a canvas application is invoked. |
| Visualforce | Created to access Visualforce pages. |
| WDC\_API | A session using the WDC API. |

Temporary session types are used during the process of switching domains. For example, when you access Lightning Experience, a temporary session is created as part of that flow.

 
| Temporary Session Type | Description |
| --- | --- |
| TempAuraExchange | Created to switch to the Lightning domain. |
| TempChatterNetworks | Created to switch to Chatter Networks or Chatter Sites. |
| TempContentExchange | Created to switch to the content domain, such as the user interface into which users enter their credentials. |
| TempLccExchange | Created to switch to the LCC domain. |
| TempLivepreviewExchange | Created to switch to using the live preview functionality in Experience Builder. |
| TempNodeExchange | Created to switch to NodeJS. |
| TempOauthAccessTokenFrontdoor | Created for a user attempting to grant access to an application using the OAuth protocol. |
| TempSitepreviewExchange | Created to switch to using an internal canvas app. |
| TempSitestudioExchange | Created to switch to using the Experience Builder user interface. |
| TempVisualforceExchange | Created to switch to the Visualforce domain. |
| TempUIFrontdoor | Created to switch to the Salesforce UI. |

#### See Also

- [View User Session Information on the Session Management Page](https://help.salesforce.com/s/articleView?id=xcloud.security_user_session_info.htm&release=264.0.0&type=5 "Monitor and protect Salesforce by reviewing active sessions and session details on the Session Management page in Setup. You can create custom list views, view details about a user associated with a specific session, and easily end suspicious sessions. Salesforce admins can view all active user sessions, and non-admins see only their sessions.")