---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9863b8ee315d4530894baa867419d66f0b9f851b07429f63d1774c1ae4aab068
title: Set Up an Experience Cloud Site for Intelligent Document Automation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_document_automation_set_up_an_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_document_automation_set_up_an_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 813a2515ad1d415ed18e46d6cb61a57ef8ff342b8bd0147d3035edde6154f57a
description: Add the Document Automation record list to an Experience Cloud Site so that patients can upload their own documents.
products:
  - Health
release: "264"
---
# Set Up an Experience Cloud Site for Intelligent Document Automation

Add the Document Automation record list to an Experience Cloud Site so that patients can upload their own documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                and Health Cloud Customer Community or Health Cloud Customer Community Plus
                licenses.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200649e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e66 ">To use Intelligent Document Automation in Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e66 ">Intelligent Document Workspace User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e66 ">To use Intelligent Document Automation on an Experience Cloud Site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200649e66 ">Intelligent Document Workspace Community User</td>

          </tr>
        </tbody>
      </table>

Digital Experiences must be enabled to complete these steps.

1. From Setup, under **Digital Experiences**, click **All Sites**.
2. Click **Builder** next to an existing site or click **New** to create a site.
    1. Select the **Customer Account Portal Template**.
    2. Enter the **Name**. We suggest Document Automation.
    3. Enter the **URL**. We suggest documentautomation.
    4. Click **Create**.
    5. Click **Builder**.
3. In the Builder navigation bar, click the dropdown next to the page name.
4. Create a page for the Intelligent Document Automation record list.
    1. Click **New Page**.
    2. Use a **Standard** page width, then click **New Blank Page**.
    3. Select **Flexible Layout**, then click **Next**.
    4. Enter the **Page Name**. We suggest Intelligent Document Automation.
    5. Enter the **URL**. We suggest documentautomation.
    6. Enter the **API Name**. We suggest DocumentAutomation.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note The Builder appends the API name you enter with \_\_c so that your API name uses the appropriate format. For example, if you enter DocumentAutomation, the API name for the page is DocumentAutomation\_\_c.
    7. Click **Create**.
5. On the Document Automation page you created, add the **Record List** component.
    1. Enter Number of Records. We suggest 25.
    2. For Layout, select **Full**.
    3. For Object Name, select **Received Document**.
    4. For Filter Name, select **Recently Viewed Received Documents**.
    5. Select **Allow list pinning**.
    6. Select **Allow inline edit**.
    7. Click **Header Properties**, and select all header property options.
    8. Select **Show All Options**.
6. **Publish** the Experience site.
7. Navigate to the Administration Workspace and add profiles and permission sets.
    1. Click the Experiences menu.
    2. Select Administration.
    3. Click **Members**.
    4. Add the System Administrator and Care Coordinator profiles to the **Selected Profiles**.
    5. **Save** your work.
8. On the Administration panel, click **Settings** and **Activate** the Experience site.

#### See Also

- [_Salesforce Help_: Set Up and Configure Your Org for Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=products.networks_setup_maintain_communities.htm&type=5&language=en_US)
- [_Salesforce Help_: Record List](https://help.salesforce.com/s/articleView?id=experience.rss_record_list_view.htm&type=5&language=en_US)