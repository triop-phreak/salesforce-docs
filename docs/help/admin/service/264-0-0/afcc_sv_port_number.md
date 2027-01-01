---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89a53ed18c3df198a568ebfc5acfd3b19b3758e8b54c84786af146140f001a17
title: Port Voice Numbers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_port_number.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_port_number.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d7ef83bca1c2f633e77f944ffadb629bc473477af7a08beea8e954711ac3cdf
description: Move up to 100 of your existing US or Canadian long code or toll-free numbers to Salesforce in a single port request. Enter your numbers, upload the required authorization documents, and submit the request. Automated email notifications keep you updated on your numbers' status, from submission to final activation.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Port Voice Numbers

Move up to 100 of your existing US or Canadian long code or toll-free numbers to Salesforce in a single port request. Enter your numbers, upload the required authorization documents, and submit the request. Automated email notifications keep you updated on your numbers' status, from submission to final activation.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d41683e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41683e62 ">To port a voice number:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41683e62 ">
              <p>Agentforce Contact Center Admin (Salesforce Voice)</p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US&amp;type=5" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

**Before You Begin**

- **Get number lease entitlements.** Buy the number lease entitlement from Salesforce for each number type that you plan to port: 10-digit long code (10DLC) or toll-free. After the entitlement is provisioned in your org, number porting is enabled. Each number that you port uses one license, so your org needs one available license for each number in your request.
- **Plan your batches.** Every number in a porting request must have the same country and number type. To port both 10DLC and toll-free numbers, submit a separate request for each type.
- **Gather your numbers and documents.** All documents must be PDF files of 1 MB or smaller.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Due to carrier restrictions, voice porting is only available during business days.

  
| Document | 10DLC numbers | Toll-free numbers |
| --- | --- | --- |
| Letter of Authorization (LOA) | Required | Required |
| Customer Service Record (CSR) | Required | Not applicable |
| Recent invoice from your current carrier | Not applicable | Optional. Helps your current carrier verify account ownership faster. |

You can download an LOA template while you create the port request. A single signed LOA covers every carrier in the request.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Porting usually takes about 2 weeks. Your current service stays active until the scheduled transfer date, when your numbers switch to Salesforce in seconds.

1. From Setup, in the Quick Find box, enter Communication Channels, and then select **Communication Channels**.
2. From the Numbers tab, click **Add External Number**.
3. Click **Port Numbers**.
4. Review the information on the Before You Begin page, and then click **Start**.
5. Select a country and number type. You don’t need to add your country code with the number.
6. In Add Numbers, enter up to 100 phone numbers, separated by commas or new lines. Use E.164 format (for example, +14155550100).
7. Click **Add Numbers**. The numbers appear in the Added Numbers list with a status. To remove a number, click the Delete on its row.
8. Review the status of each number, and fix any errors. For more information on each number status, see [Number Statuses](https://help.salesforce.com/s/articleView?id=service.afcc_sv_port_number_statuses.htm&release=264.0.0&type=5 "When you add numbers to be ported, Salesforce validates each number and shows its status. Learn what each status means.").
9. Click **Next**. If any numbers have errors, you're asked whether to continue without them. To fix the errors, click **Back**. To submit only the numbers with a Ready status, click **Continue**. Numbers with errors aren't included in the port request.
10. On the Upload Documents page, upload the documents for your number type.
    1. Under Letter of Authorization (LOA), click **Download template**. Complete and sign the template, and then click **Upload** to add the signed copy.
    2. For 10DLC numbers, under Customer Service Record (CSR), click **Upload** and add the most recent CSR for the numbers you're porting.
    3. (Optional) For toll-free numbers, under Invoice, click **Upload** and add a recent invoice from your current carrier.
11. Click **Submit**.

After you submit, you get an email from Salesforce asking you to confirm your business address and preferred porting window. The requested porting date and time must be at least 3 business days from the current date. Reply to the email with the requested details. Further email notifications keep you updated on the request until your numbers are active.

After your number is successfully ported, [create and configure a PSTN voice channel](https://help.salesforce.com/s/articleView?id=service.afcc_sv_create_channel.htm&release=264.0.0&type=5 "Create a voice channel for a toll free or 10-digit long code Public Switched Telephone Network (PSTN) number.") to make and answer calls from your ported number from Agentforce Contact Center.

- **[Number Statuses](https://help.salesforce.com/s/articleView?id=service.afcc_sv_port_number_statuses.htm&release=264.0.0&type=5)**  
    When you add numbers to be ported, Salesforce validates each number and shows its status. Learn what each status means.