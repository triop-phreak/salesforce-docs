---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 759f0e88dafe3aa9dddd687d49c464d9e18931b8259d3a140f003a346cdb415b
title: Data Access Control
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/pages-security-tips-data-access-control.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/pages-security-tips-data-access-control.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8b0ebb8c6bceaedbc720468f7f2f626530354280b3aec5400326caceb490a93
products:
  - Salesforce Platform
---

# Data Access Control

The Salesforce Platform makes extensive use of data sharing rules. Each object has permissions and can have sharing settings that users can read, create, edit, and delete. These settings are enforced when using all standard controllers.

When using an Apex class, the default behavior is tp respect built-in user permissions and field-level security restrictions during execution, that is, as if the class were declared as `with sharing`. For example, consider this Apex pseudo-code.



```apex
public class customController {
    public void read() {
        Contact contact = [SELECT id FROM Contact WHERE Name = :value];
    }
}

```

In this case, only contact records for the current user are searched.

The platform uses the security sharing permissions of the user currently logged in, rather than granting full access to all records.
