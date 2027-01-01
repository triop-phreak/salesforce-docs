---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dd17e9e368a1dafe858b0fed065ebe746591c128c27708157fef85592e3f1f7
title: Trip Lists Based Visit Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_trip_lists_based_visit_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_trip_lists_based_visit_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 856060cfddb0e0bcca704ae1ec04c5bc73cb8fdfd518f4f207245b17018e66c1
description: You can plan visits according to the customer sequence defined in a trip list. Depending on the trip list configuration, you can plan multiple visits for a customer in a single day.
products:
  - Consumer Goods
release: "264"
---
# Trip Lists Based Visit Planning

You can plan visits according to the customer sequence defined in a trip list. Depending on the trip list configuration, you can plan multiple visits for a customer in a single day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d7243e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7243e49 ">To create visits using trip lists:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7243e49 ">Visit Planning</td>
          </tr>
        </tbody>
      </table>

The start time of visits is determined using these criteria:

- The operating hours configured for the user in the Internal Organization Unit settings.
- If no operating hours are configured for the user in the Internal Organization Unit, the visit is created with a default start time of 9:00 AM and its status is set to Unscheduled.

The types of trip lists are:

- Daily Trip List: A daily trip list defines an ordered sequence of customer accounts to visit on a selected date. Each customer entry links an account to the route and specifies the account’s position in the sequence and the dates when the entry is valid. When you generate visits, the trip list plans visits for accounts with entries valid on the selected date, in sequence.
- Weekly Trip List: A weekly trip list defines customer accounts to visit on specified days of the week. Each customer entry associates an account to the route and specifies its day, sequence, and validity dates. When you generate visits for a week, the trip list plans visits for accounts with valid entries on their assigned days, in the sequence for each day.

The trip list configuration determines whether multiple entries for an account result in multiple visits.

1. From the App Launcher, find and select Visits.
2. Click Generate Visits.
3. On the Select a visit planning option screen, select Trip List Based and click Next.
4. On the Filter Trip Lists screen, select an Internal Organization Unit, Date, and a trip list Type and click Next.
5. On the next screen, select a trip list you want to create the visit for.
6. Save your changes.
    
    The system creates visits for the selected trip lists and displays a confirmation showing the total number of visits created.