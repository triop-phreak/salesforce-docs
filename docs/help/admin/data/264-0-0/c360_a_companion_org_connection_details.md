---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1e16c2968af7e27fcba64774144595e1a30f7cf989155b2d9a74511a7e46bf6
title: Data 360 Connection Details on Companion Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_companion_org_connection_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_companion_org_connection_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7747c03895448c5c1b51f42abf355d53f065a9613480746139a85b5e0a62205
description: In a companion org, you can identify your home org, check what data spaces are shared with your org, and check the health of your companion org's connection in Setup. Use the Connected Org name and Instance details to identify the Data 360 your org is connected to and the geographical region it's housed at.
products:
  - Data 360
release: "264"
---
# Data 360 Connection Details on Companion Orgs

In a companion org, you can identify your home org, check what data spaces are shared with your org, and check the health of your companion org's connection in Setup. Use the Connected Org name and Instance details to identify the Data 360 your org is connected to and the geographical region it's housed at.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d175520e36">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175520e36 ">Set up the connection from the home org</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175520e36 ">
            <p>Standard System admin profile AND</p>
            <p style="margin-bottom:0;">Data Cloud Architect permission
              set</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175520e36 ">Authorize the connection from the companion org</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175520e36 ">Standard System admin profile</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

The connection must be initiated from the home org. When prompted during setup, log in to the companion org by using System Admin credentials.

In Setup, search for Data Cloud Connection and select **Data Cloud Connection**.

The Data Cloud One page in Data Cloud Setup provides information about the status and health of your companion org's connection to Data 360 and your shared data spaces. Use the Connected Org name and Instance details to identify the Data 360 your org is connected to and the geographical region it's housed at.

#### See Also

- [_Salesforce Help_: Data Cloud One Companion Connection Statuses](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_statuses.htm&type=5&language=en_US)