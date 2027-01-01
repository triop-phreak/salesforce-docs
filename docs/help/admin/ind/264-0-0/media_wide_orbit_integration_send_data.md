---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 379dc9def8468608ac240438cef7899fe0af158ceb69116ffae3f78bca5ace56
title: Automated Processes to Send Account Information to WideOrbit WO Traffic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_wide_orbit_integration_send_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_wide_orbit_integration_send_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb22190e4e2ac6baad43f173b21192906153420109490e679a6a28a8d635ee20
description: Admins can set up automated processes that enable sales reps to easily send account information to the company's WideOrbit WO Traffic instance.
products:
  - Media
release: "264"
---
# Automated Processes to Send Account Information to WideOrbit WO Traffic

Admins can set up automated processes that enable sales reps to easily send account information to the company's WideOrbit WO Traffic instance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud</td></tr></tbody></table>

## Send Information by Using MuleSoft Direct App

Here are a few automated processes that you can use to invoke the Media External Account WideOrder Integrations API MuleSoft app to send account information to WO Traffic.

 
| Automated Process | How to Use |
| --- | --- |
| Apex | Create an Apex class that invokes the Mulesoft app. You can execute the Apex class from a custom button on Account record pages. |
| Flow | Create a flow that's run when records such as account or ad server account are created or updated, or when a user clicks a custom button. |

After the Mulesoft app updates the account information in WO Traffic, the Account External Identifier field of the ad server account is updated with the account ID from the WO Traffic instance.

## Send Information by Using a Business API

Here are a few automated processes that you can use to execute the Account Sync Outbound business API to retrieve information about accounts.

 
| Automated Process | How to Achieve |
| --- | --- |
| Flow | Create a flow that's run when records such as account or ad server account are created or updated, or when you click a custom button. |
| Development Tools | Use tools such as Postman to execute the API. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important You can't execute the Account Sync Outbound API from an Apex class or method.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip The automated process can use the Active custom field on the Account object to ensure that information about inactive accounts isn't sent to the company's WO Traffic instance.