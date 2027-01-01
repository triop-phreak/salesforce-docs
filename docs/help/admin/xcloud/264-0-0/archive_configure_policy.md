---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eb007fd17f3a8260ec9c1c437294eeae6aa178badf2065f580fd163f2fffe20
title: How to Configure Legacy Salesforce Archive Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_configure_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_configure_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8479f746ae3acdb9cdd06050c0816140a79021e38439f89860c958d7f790384a
description: Learn how to configure a Legacy Salesforce Archive policy with this step-by-step guide.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# How to Configure Legacy Salesforce Archive Policies

Learn how to configure a Legacy Salesforce Archive policy with this step-by-step guide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Archive license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65923e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65923e46 ">To create, edit, and schedule Archive Policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65923e46 ">Manage Archive Policies</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Legacy Salesforce Archive. Read about the Archive managed package in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The file storage pricing for Salesforce Archive is calculated at 10% of the actual GB used. For example, if an org is storing 100 GB of files in Salesforce Archive, the "effective storage" GB that will be charged to the customer is 10 GB.

- **[Create a Legacy Salesforce Archive Policy](https://help.salesforce.com/s/articleView?id=xcloud.archive_create_policy.htm&release=264.0.0&type=5)**  
    Create and save a new Legacy Salesforce Archive policy. After your policy is created, you can target the records that you want to archive by adding objects.
- **[Add Objects to a Legacy Salesforce Archive Policy](https://help.salesforce.com/s/articleView?id=xcloud.archive_add_objects.htm&release=264.0.0&type=5)**  
    To specify the records and files that you want to archive, add an object to your Legacy Salesforce Archive policy. While configuring the object, you determine which records to process, how to handle related files and attachments, and which related objects to archive in addition to the primary object.
- **[Set the Run Schedule for a Legacy Salesforce Archive Policy](https://help.salesforce.com/s/articleView?id=xcloud.archive_run_schedule.htm&release=264.0.0&type=5)**  
    Define when and how often your Legacy Salesforce Archive policy executes. For example, you can choose to manually start your policy, or you can schedule it to run at regular intervals.
- **[Preview a Legacy Salesforce Archive Policy](https://help.salesforce.com/s/articleView?id=xcloud.archive_preview_policy.htm&release=264.0.0&type=5)**  
    Generate and acknowledge a preview of your Legacy Salesforce Archive policy. Previews estimate the number of records and files that your policy affects, helping you evaluate its impact on the data in your org.
- **[Publish and Manage a Legacy Salesforce Archive Policy](https://help.salesforce.com/s/articleView?id=xcloud.archive_manage_policy.htm&release=264.0.0&type=5)**  
    To add your Legacy Salesforce Archive policy to the job queue, publish it. You can also edit, delete, or immediately run a policy.