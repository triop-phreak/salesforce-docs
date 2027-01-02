---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21726a3806dbc016f86e703f1074b932fc7e74fc08ea196964b86300eabe2e28
title: Examples of DataWeave in Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/dataweave/dataweaveinapex-usecase.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/dataweaveinapex-usecase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25d830833ff6d6794e4bb4bc6e53fd860a11aa41c4c4cb26e738df1a2f927715
products:
  - Salesforce Platform
---

# Examples of DataWeave in Apex

Here are code samples that demonstrate DataWeave in Apex.

To use DataWeave in Apex, follow these instructions with associated examples.

- Create a DataWeave script source file.

  For example: `csvToContacts.dwl`.

  

  ```nolang
  %dw 2.0
  input records application/csv
  output application/apex
  ---
  records map(record) -> {
   FirstName: record.first_name,
   LastName: record.last_name,
   Email: record.email
  } as Object {class: "Contact"}

  ```

- Create the associated metadata file.

  For example: `csvToContacts.dwl-meta.xml`.

  

  ```xml
  <?xml version="1.0" encoding="UTF-8"?>
  <DataWeaveResource xmlns="http://soap.sforce.com/2006/04/metadata">
      <apiVersion>58.0</apiVersion>
      <isGlobal>false</isGlobal>
  </DataWeaveResource>

  ```

- Push the source to the scratch org using Salesforce CLI version v7.151.9 or higher. See [Salesforce CLI Release Notes](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71511-may-19-2022).
- Invoke the DataWeave script from Apex and check the results from anonymous Apex.

  This example invokes the `csvToContacts.dwl` script.

  

  ```apex
  // CSV data for Contacts
  String inputCsv = 'first_name,last_name,email\nCodey,"The Bear",codey@salesforce.com'; 
  DataWeave.Script dwscript = new DataWeaveScriptResource.csvToContacts();
  DataWeave.Result dwresult = dwscript.execute(new Map<String, Object>{'records' => inputCsv});
  List<Contact> results = (List<Contact>)dwresult.getValue();

  Assert.areEqual(1, results.size());
  Contact codeyContact = results[0];
  Assert.areEqual('Codey',codeyContact.FirstName);
  Assert.areEqual('The Bear',codeyContact.LastName);
  ```

**note:** Extensive code samples that demonstrate the DataWeave in Apex feature are available on [Developerforce](https://github.com/developerforce/DataWeaveInApex).
