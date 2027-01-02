---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7ab877f35dc5650151042c10c1dfbaef222d0a5896010044ceddc27c90b1a1f
title: Create a Hierarchical Table of Record Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-table-tree-grid.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-table-tree-grid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbe981fa278242c8d8c1f046f0336cce55d14655931178522d93a8b946dfbfcc
products:
  - Salesforce Platform
---
# Create a Hierarchical Table of Record Data

The `lightning-tree-grid` component displays rows of data that can be expanded to reveal child records.

The `lightning-tree-grid` component is built on `lightning-datatable` and supports a subset of its features. See [Display Record Data in a Table](https://developer.salesforce.com/docs/platform/lwc/data/data-table-intro.md) for a comparison of features offered by each component.

## Display Records and Child Records

Let’s create a table that displays accounts with associated cases. Each row-level action enables you to edit the account or case record using the navigation service.

![A data table displaying accounts and associated new cases](https://developer.salesforce.com/media/data_table_tree_grid.png)

Let’s get our data using Apex. In this example, `CaseController.cls` contains a SOQL statement that returns the account names and all associated cases with a status of `New`.

```apex
//CaseController.cls
public with sharing class CaseController {
    @AuraEnabled(cacheable=true)
    public static list<Account> getNewCasesForAccounts(){
        return [SELECT Name, (
                SELECT Id, CaseNumber, Status FROM Cases WHERE toLabel(Status) = 'New')
                FROM Account WHERE Id IN (SELECT AccountId FROM Case)];
    }
}

```

In your JavaScript file `myTreeGrid.js`, use `@wire` to call the Apex method. Define rows that contain child items using the `_children` key. Rows with child items display with a chevron button that toggles the child items.

```javascript
//myTreeGrid.js
import { LightningElement, wire, track } from "lwc";
import { NavigationMixin } from "lightning/navigation";

import getNewCases from "@salesforce/apex/CaseController.getNewCasesForAccounts";

const actions = [{ label: "Edit", name: "edit_record" }];

const COLS = [
  {
    fieldName: "Name",
    label: "Account Name",
  },
  {
    fieldName: "CaseNumber",
    label: "New Cases",
    cellAttributes: {
      iconName: { fieldName: "iconName" },
    },
  },
  {
    type: "action",
    label: "Edit Record",
    typeAttributes: {
      rowActions: actions,
      menuAlignment: "right",
    },
  },
];

export default class MyTreeGrid extends NavigationMixin(LightningElement) {
  @track myData = [];
  columns = COLS;
  error;

  @wire(getNewCases)
  wiredCases({ error, data }) {
    if (error) {
      // Handle error
      this.error = error;
    } else if (data) {
      // Process record data
      var strData = JSON.parse(JSON.stringify(data));

      strData.map((row, index) => {
        if (row["Cases"]) {
          row._children = row["Cases"]; //define rows with children
          delete row.Cases;

          let iconKey = "iconName";
          row[iconKey] = "standard:case";
        }
      });
      this.myData = strData;
    }
  }

  handleRowAction(event) {
    const action = event.detail.action;
    const row = event.detail.row;
    switch (action.name) {
      case "edit_record":
        this[NavigationMixin.Navigate]({
          type: "standard__objectPage",
          attributes: {
            objectApiName: "Case",
            actionName: "edit",
            recordId: row.Id,
          },
        });
        break;
    }
  }
}
```

## Use the `lightning-tree-grid` Component

After you define the rows and columns, you can display your data using the `lightning-tree-grid` component.


```html
<!--myTreeGrid.html-->
<template>
  <lightning-tree-grid
    columns={columns}
    data={myData}
    key-field="Id"
    onrowaction={handleRowAction}
  >
  </lightning-tree-grid>
</template>
```

**See Also**

- [_Component Reference_: `lightning-tree-grid`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-tree-grid)
