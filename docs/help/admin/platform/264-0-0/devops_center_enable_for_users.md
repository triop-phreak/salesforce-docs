---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8f3c1c4f8ce861df295d93339d3c2bcd6806c6c8c2b9f187775c8b7ba579f88
title: Access Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_enable_for_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_enable_for_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d7a781954ef9955afba9413c5938cc16d7b803e9bac4356912891a28e3eacf1
description: Lifecycle Center is enabled by default in your Salesforce org, so you don't have to turn it on. You can open it directly from the App Launcher. The first time you open it, accept the DX Tools terms and conditions.
products:
  - Salesforce Platform
release: "264"
---
# Access Lifecycle Center

Lifecycle Center is enabled by default in your Salesforce org, so you don't have to turn it on. You can open it directly from the App Launcher. The first time you open it, accept the DX Tools terms and conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating Zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28675e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28675e92 ">To access Lifecycle Center: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28675e92 ">Customize Application OR Enable DevOps Core User Permission</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Use only one product at a time: either Lifecycle Center or DevOps Center (Managed Package). To use Lifecycle Center, we recommend that you disable DevOps Center (Managed Package).

If you use DevOps Center (Managed Package), complete additional steps to associate your development environment with Lifecycle Center. See [Switch from DevOps Center (Managed Package) to Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_managed_package_to_next_gen.htm&release=264.0.0&type=5 "If your team recently migrated from DevOps Center (Managed Package) to Lifecycle Center, remove your existing DX Inspector connection and reconnect to Lifecycle Center so that your commits go to the right project.").

1. From the App Launcher, find and select **Lifecycle Center (DevOps Center)**.
2. The first time you open Lifecycle Center, review and accept the DX Tools terms and conditions.
    
    This unified agreement also applies to other Salesforce DX tools including Agentforce Vibes IDE, Lifecycle Center, DX Inspector, and Scale Center.

If you don't want Lifecycle Center available in your org, a Lifecycle Center Admin can disable it. From Setup, in the Quick Find box, enter Lifecycle Center, select **Lifecycle Center**, and then turn it off.