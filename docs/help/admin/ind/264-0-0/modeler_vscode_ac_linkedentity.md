---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2707bdea94898b17e397035dda5ac45250dfe3b4294e341ce92e3ff961389e2
title: LinkedEntityAttributeName Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_linkedentity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_linkedentity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bed253177e78fc961847f82a02f9f35c2fb5833ab861f52953aaadc53a188df
description: The Salesforce Datasource contracts use the linkedEntityAttributeName attribute to support Salesforce files.
products:
  - Consumer Goods
release: "264"
---
# LinkedEntityAttributeName Attribute

The Salesforce Datasource contracts use the linkedEntityAttributeName attribute to support Salesforce files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The linkedEntityAttributeName attribute is available in the root node.

## Sample Code

```
<DataSource name="DsLoCallAttachments" backendSystem="sf" editableEntity="ACCL_File"
businessObjectClass="LoCallAttachments" external="false" distinct="false" readOnly="false"
schemaVersion="1.1" linkedEntityAttributeName = "clbMainPKey">
     <Attributes>movie
          <Attribute name="pKey" table="ACCL_FileLink" column="Id" />
          <Attribute name="clbMainPKey" table="ACCL_FileLink" column="ParentId" />
      </Attributes>
</DataSource>
```