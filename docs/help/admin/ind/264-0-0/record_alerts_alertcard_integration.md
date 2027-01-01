---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bac133f4a04613f40d2e985f2095cedf9227426bf3702b67bea0102d6cb1acf0
title: Customize Record Alerts With Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_alertcard_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_alertcard_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec9f212003aaef1f81a5b510e93411dd4012190fcb40b8e29a994272ea095f0a
description: Set up integration procedures in OmniStudio to control how you retrieve data into record alert FlexCards.
products:
  - Manufacturing
release: "264"
---
# Customize Record Alerts With Integration Procedures

Set up integration procedures in OmniStudio to control how you retrieve data into record alert FlexCards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2074e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2074e40 ">To use FlexCards and Integration Procedures for <span>Record Alerts</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2074e40 ">
              <p style="margin-bottom:0;">OmniStudio Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/images/icon_note.png)

Note Cloning, customizing, and editing of FlexCards and Integration Procedures aren't supported in Summer '22.

OmniStudio Integration Procedures are declarative, server-side processes that execute multiple actions in a single server call. Integration procedures can read and write data from Salesforce and from external systems (using REST calls) and can call Apex code.

- alert/dismiss: Customize the behavior of the dismiss action on the alert.
- alert/snooze: Customize the behavior of the snooze action on the alert.
- recordAlerts/get: Customize which alerts are retrieved for the alert card and how to display them.

1. In the OmniStudio app, from the navigation bar, select **OmniStudio Integration Procedures**.
2. Click an integration procedure to customize it.

#### See Also

- [_Salesforce Help_: OmniStudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5&language=en_US)