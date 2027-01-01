---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db8153d5517ac015fed4bf56b3ea5c703a805acd34516c82ff47d4cda21852ca
title: Configure Relationship Graph Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_configure_relationship_graph_properties_32222.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_configure_relationship_graph_properties_32222.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c251f8d53947eb6c2bf7419ba1b15a48ae67af18817c5774a0b7e02505f34f99
description: "Vlocity supports the following objects as Party objects:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Relationship Graph Properties

Vlocity supports the following objects as Party objects:

- Account
- Contact
- Household

When a new Party object record is created, the record has a corresponding record in the Party\_\_c object, which links to the newly created record. You can display the relationship graph on any object that has a lookup to the Party\_\_c object and has a standard Name field. To show relationships from any object to one or more parties, you must define relationship types where the Source Party Type is blank. You must have a lookup from your junction object to the Vlocity Party Relationship Type so that the type of each party relationship can be defined. For more information about party relationship types, see Create a New Party Relationship TypeCreate a New Party Relationship Type.

You can configure relationship graph labels to display additional fields.

```
<namespace:PartyHierarchy rootObjId="{!Opportunity.AccountId}"  secondaryRootTitle="Name" secondaryChildTitle="ContactId__r.Title" />
```

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64067e51">
            <p style="margin-bottom:0;">Component Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64067e56">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64067e61">
            <p style="margin-bottom:0;">Example</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64067e66">
            <p style="margin-bottom:0;">Optional?</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e51 ">
            <p style="margin-bottom:0;">
              <samp class="parmname">rootObjId</samp>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e56 ">
            <p style="margin-bottom:0;">The <samp class="parmname">rootObjId</samp> property is required
              if the object displayed is not a party. If the <samp class="parmname">rootObjId</samp>
              is not set, ID is assumed.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e61 ">
            <p style="margin-bottom:0;">
              <code>rootObjId =
                      "{!Opportunity.AccountId}"</code>
            </p>
          </td>
          <td data-label="Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e66 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Component Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e51 ">
            <p style="margin-bottom:0;">
              <samp class="parmname">secondaryRootTitle</samp>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e56 ">
            <p style="margin-bottom:0;">The detail title on the root object, which is a field
              on the associated party</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e61 ">
            <p>
              <code>secondaryRootTitle = "Name"</code>
            </p>
            <p style="margin-bottom:0;">This is the name of an Account.</p>
          </td>
          <td data-label="Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e66 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Component Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e51 ">
            <p style="margin-bottom:0;">
              <samp class="parmname">secondaryChildTitle</samp>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e56 ">
            <p style="margin-bottom:0;">The detail title on child party nodes</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e61 ">
            <p style="margin-bottom:0;">
              <code>secondaryChildTitle =
                      "ContactId__r.Title"</code>
            </p>
          </td>
          <td data-label="Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e66 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Component Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e51 ">
            <p style="margin-bottom:0;">
              <samp class="parmname">rootRelationship</samp>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e56 ">
            <p style="margin-bottom:0;">If the root is not a Party object or does not have a
              lookup to a Party object, but is associated with Party records, this property
              specifies the junction object.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e61 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">&lt;c:PartyHierarchy&nbsp;rootRelationship&nbsp;= "InsuranceClaimPartyRelationship__c" 
rootRelKey = "ClaimId__r" 
partyRelKey = "PartyId__r" 
rootRelTypeKey="PartyRelationshipType__r"/&gt;</code></pre>
          </td>
          <td data-label="Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e66 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Component Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e51 ">
            <p style="margin-bottom:0;">
              <samp class="parmname">rootRelKey</samp>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e56 ">
            <p style="margin-bottom:0;">Lookup to the root object in
              <code>rootRelationship</code>
            </p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e61 ">
            <p style="margin-bottom:0;">
              <code>rootRelKey = "ClaimId__r"</code>
            </p>
          </td>
          <td data-label="Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e66 ">
            <p style="margin-bottom:0;">Required if the root object is not a Party
              object</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Component Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e51 ">
            <p style="margin-bottom:0;">
              <samp class="parmname">rootRelTypeKey</samp>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e56 ">
            <p style="margin-bottom:0;">The Relationship field in
              <samp class="parmname">rootRelationship</samp>. This is a lookup to
              PartyRelationshipType__c.
            </p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e61 ">
            <p style="margin-bottom:0;">
              <code>rootRelTypeKey =
                        "PartyRelationshipType__r"</code>
            </p>
          </td>
          <td data-label="Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e66 ">
            <p style="margin-bottom:0;">Required if the root object is not a Party
              object</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Component Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e51 ">
            <p style="margin-bottom:0;">
              <samp class="parmname">partyRelKey</samp>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e56 ">
            <p style="margin-bottom:0;">Lookup to the Party object in
              <samp class="parmname">rootRelationship</samp>
            </p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e61 ">
            <p style="margin-bottom:0;">
              <code>partyRelKey = "PartyId__r"</code>
            </p>
          </td>
          <td data-label="Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e66 ">
            <p style="margin-bottom:0;">Required if the root object is not a Party
              object</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Component Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e51 ">
            <p style="margin-bottom:0;">
              <samp class="parmname">pLevels</samp>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e56 ">
            <p style="margin-bottom:0;">The number of levels displayed, which can also be
              controlled by custom settings. For more information, see Limit the Levels Within
              the Relationship GraphLimit the Levels Within the Relationship Graph.</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e61 ">
            <p>
              <code>pLevels = "3"</code>
            </p>
            <p style="margin-bottom:0;">The default is
              5.</p>
          </td>
          <td data-label="Optional?" class="slds-cell-wrap" style="vertical-align:top;" headers="d64067e66 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>
        </tr>
      </tbody>
    </table>

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Visualforce Page to Create a Relationship Graph

```
<apex:page standardController="vlocity_ps_Case_c" showHeader="false"
sidebar="false" docType="html-5.0">
   <vlocity_ps:PartyHierarchy
      rootRelationship="vlocity_ps_PSCasePartyRelationship_c"
      rootRelKey="vlocity_ps_PSCaseId_r"
      partyRelKey="vlocity_ps_PartyId_r"
      rootRelTypeKey="Party_Relationship_Type__r"
   />
</apex:page>
```

**Relationship Graph Results From Example Code**

![Relationship Graph Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_relationshipgraph_visualforce.png)