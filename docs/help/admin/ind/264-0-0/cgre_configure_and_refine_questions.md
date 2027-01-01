---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe424fc8959a8d1dcc4f8e4a86ed873c78eb029f06a43d836335b139b4423fe3
title: Configure & Refine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_configure_and_refine_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_configure_and_refine_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 083dbe802103613c3c3b355e1398f219137840a8a742ab16697378a69faa4453
description: The Configure & Refine tab lists every question linked to the assessment task definition and lets you arrange them into a parent/child hierarchy with conditional logic.
products:
  - Consumer Goods
release: "264"
---
# Configure & Refine

The Configure & Refine tab lists every question linked to the assessment task definition and lets you arrange them into a parent/child hierarchy with conditional logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4397e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4397e49 ">To configure and refine questions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4397e49 ">Visit and Activity Configuration</td>
          </tr>
        </tbody>
      </table>

1. Open the assessment task definition and click Configure & Refine.
2. Drag a question onto another question to make it conditional on that question's answer. The question you drop becomes the child.
3. Choose the parent answer value — for example, True or False for a yes/no question, or one or more values for a picklist question.
4. Edit other fields on the question directly in this view — for example, mark it Mandatory.
5. Save your changes.

Note: The parent question must be Active before you can save a conditional relationship against it.