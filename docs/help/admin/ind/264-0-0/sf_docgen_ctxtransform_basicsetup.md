---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f214a606d49bc35e4250af9fe5040f87781fd6680b3c426d0b8bd44c7703179
title: Set Up Data Transformation for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_ctxtransform_basicsetup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_basicsetup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ed1e4c234ebcb6dfef537d22cc6e0aa5e7294eabad190ecbce0ac47f7cf201d
description: Convert flat data into hierarchical structures, group records, and calculate values by defining the context and configuring the Data Processing Engine (DPE) structure.
products:
  - Salesforce Document Generation
release: "264"
---
# Set Up Data Transformation for Document Generation

Convert flat data into hierarchical structures, group records, and calculate values by defining the context and configuring the Data Processing Engine (DPE) structure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18280e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18280e73 ">To set up the data transformation structure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18280e73 ">DocGen Designer with Admin Persona</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Context Definitions, and then select **Context Definitions**.
2. Create a context definition.
    1. Click **New**.
    2. Name the definition, and enter the required information.
    3. Turn on **Transform available** toggle, and then click **Next**.
    4. Add the required nodes, and click **Next**.
        
        For example: Quote, and Quote Line Items.
    5. For each node, select an input type, the data type, and values if you have a key-value pair.
    6. Save your context definition.
3. Configure the data transformation.
    1. Open the context definition.
    2. On the Transform tab, click **New Transform**.
        
        A DPE window opens.
    3. Configure the data transformation details.
    4. Click **Done**.
    5. In the DPE, define the sequence and map the parent-child relationships by creating the necessary nodes.
    6. Save and activate the transformation.

#### See Also

- [Work with Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_work_with_dpe.htm&type=5&language=en_US)
- [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US)