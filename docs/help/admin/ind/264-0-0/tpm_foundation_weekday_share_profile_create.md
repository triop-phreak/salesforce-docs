---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6c4ffe6e01b16d940bd7cea4462232c066cbe63ac70bd16546691b0eb86a741
title: Create a Weekday Share Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_weekday_share_profile_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_weekday_share_profile_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05bf1f388634dbc207f881ab6ce1b333e70c87b9838d8558b7fe1ad4c8611baa
description: Create a weekday share profile (WDSP) to define the KPI distribution percentage or volume.
products:
  - Consumer Goods
release: "264"
---
# Create a Weekday Share Profile

Create a weekday share profile (WDSP) to define the KPI distribution percentage or volume.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79019e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79019e66 ">To create a weekday share profile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79019e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and open **Week Day Share Profiles**.
2. Click **New**.
3. Select the sales organization.
4. Enter a description for the profile.
    
    You can enter descriptions for any language configured in the sales organization.
5. Enter the value or percentage for each weekday.
    
    Based on your system configuration, you can either enter a value or percentage.
    
    Make sure that profiles have a total distribution greater than zero. If a profile with zero values is used for every day of the week, Trade Promotion Management (TPM) multiplies the Key Performance Indicator (KPI) values by zero.
6. Save your changes.

To make the WSDP the sale organization’s default WDSP, add it to the sales organization record.