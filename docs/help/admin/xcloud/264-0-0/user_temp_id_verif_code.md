---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89d5177ce33846a13535ad35f1ddb771a0f81b93da3761f504eb0498879fd396
title: Verify Your Identity for Your Salesforce Org with a Temporary Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_temp_id_verif_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_temp_id_verif_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 714343e34c97c73bdc738086ffc75733bb41468d459f18d2b20cd494ace639d3
description: If you don’t have access to the verification method that you usually use for multi-factor authentication (MFA), ask your Salesforce admin to give you a temporary verification code. The code is valid for 1 to 24 hours. Your admin sets the expiration time, but you can expire the code early if you no longer need it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Verify Your Identity for Your Salesforce Org with a Temporary Code

If you don’t have access to the verification method that you usually use for multi-factor authentication (MFA), ask your Salesforce admin to give you a temporary verification code. The code is valid for 1 to 24 hours. Your admin sets the expiration time, but you can expire the code early if you no longer need it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

If your Salesforce admin has given other users permission to help you with MFA, they can give you a temporary code. Your company’s Help Desk or support staff, for example, sometimes has this permission.

The temporary code is for MFA only. It isn’t valid for identity verification when you log in from a browser or app we don’t recognize.

1. Ask your Salesforce admin (or someone designated by your admin) for a temporary verification code.
    
    Your admin sets how long the code is valid. You can use the code multiple times until it expires. You get an email notification whenever your admin generates a temporary code for you.
2. Enter the temporary code where prompted in the identity verification screen.
3. If you don’t need the code any more and it’s still valid, expire the code.
    1. From your personal settings, enter Advanced User Details in the Quick Find box, then select **Advanced User Details**. No results? Enter Personal Information in the Quick Find box, then select **Personal Information**.
    2. Find Temporary Verification Code and click **Expire Now**.