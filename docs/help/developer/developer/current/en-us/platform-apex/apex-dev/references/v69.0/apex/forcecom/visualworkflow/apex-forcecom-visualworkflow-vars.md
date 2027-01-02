---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32d3def49c69e2ad972c2a0597fcb48737e2168b672308c30e88dd4f0c5dd859
title: Getting Flow Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/visualworkflow/apex-forcecom-visualworkflow-vars.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-forcecom-visualworkflow-vars.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a42fa8f945c777ff81a589546a32e816c71ea36c165b0bf88828fce7bee877e4
products:
  - Salesforce Platform
---

# Getting Flow Variables

You can retrieve flow variables for a specific flow in Apex.

The `Flow.Interview` Apex class provides the `getVariableValue` method for retrieving a flow variable, which can be in the flow embedded in the Visualforce page, or in a separate flow that is called by a subflow element. This example shows how to use this method to obtain breadcrumb (navigation) information from the flow embedded in the Visualforce page. If that flow contains subflow elements, and each of the referenced flows also contains a _vaBreadCrumb_ variable, the Visualforce page can provide users with breadcrumbs regardless of which flow the interview is running.



```apex
public with sharing class SampleContoller {

   // Instance of the flow
   public Flow.Interview.Flow_Template_Gallery myFlow {get; set;}

   public String getBreadCrumb() {
      String aBreadCrumb;
      if (myFlow==null) { return 'Home';}
      else aBreadCrumb = (String) myFlow.getVariableValue('vaBreadCrumb');

      return(aBreadCrumb==null ? 'Home': aBreadCrumb);

   }
}

```

**See Also**

- [_Apex Reference Guide_: Interview Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/flow_interview_class.htm)
