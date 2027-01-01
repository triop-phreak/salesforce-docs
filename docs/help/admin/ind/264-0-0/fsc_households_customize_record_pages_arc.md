---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4124d6a2269d7639077fd87c1f7ad6cf88bf256adcd0ab5c04a1ab14379eaa2f
title: Customize Record Pages to Visualize Households with Actionable Relationship Center (ARC) Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_customize_record_pages_arc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_customize_record_pages_arc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f46df2de989e73308580721fd920c3e862a2d46e33f6e17b5496133b69b06e2c
description: Help your users visualize complex household relationships by adding the prebuilt Actionable Relationship Center (ARC) graph to household record pages.
products:
  - Financial Services
release: "264"
---
# Customize Record Pages to Visualize Households with Actionable Relationship Center (ARC) Graphs

Help your users visualize complex household relationships by adding the prebuilt Actionable Relationship Center (ARC) graph to household record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d71264e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71264e68 ">To add the ARC Relationship Graph component to a record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71264e68 ">
              <p>View permissions information</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application user
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

By default, a prebuilt ARC graph is included on the default record pages depending on your data model.

  
| Data Model | Prebuilt ARC Graph Name | Default Record Page |
| --- | --- | --- |
| Standard | Household Graph | Household Record Page, Person Account Record Page |
| Managed Package | Household Graph for Managed Package | Household Record Page (Managed Package), Person Account Record Page (Managed Package) |

1. If you plan to use the default Household or Person Account record pages to visualize households, make sure that the page's record type matches the record type used to create the household.
2. [Add the relevant ARC graph to an Account or Party Relationship Group record page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_relationship_graph.htm&language=en_US).
3. [Configure visual settings for the ARC graph](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_configure_image_icon_settings.htm&language=en_US).