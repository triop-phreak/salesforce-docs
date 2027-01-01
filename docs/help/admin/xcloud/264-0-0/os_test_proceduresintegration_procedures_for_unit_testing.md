---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9af388b8535bfa21328cbab316cc61d4ca63a11a59f214b9f16e72552184ace9
title: "Test Procedures: Integration Procedures for Unit Testing (Managed Package)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_proceduresintegration_procedures_for_unit_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_proceduresintegration_procedures_for_unit_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 459779892d5344a6b6bda9613518a8d58f83bdef596dda6e08b936c9f560379a
description: For the managed package runtime, an Integration Procedure that performs a unit test is a Test Procedure. You can use a Test Procedure to unit test almost anything an Integration Procedure can invoke, such as an Omnistudio Data Mapper, a Calculation Matrix, an Apex class, or another Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Test Procedures: Integration Procedures for Unit Testing (Managed Package)

For the managed package runtime, an Integration Procedure that performs a unit test is a _Test Procedure_. You can use a Test Procedure to unit test almost anything an Integration Procedure can invoke, such as an Omnistudio Data Mapper, a Calculation Matrix, an Apex class, or another Integration Procedure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Using Test Procedures and the test framework, you can:

- Add debugging data to Test Procedure event tracking.
- Provide sample input to the entity being tested using a Set Values for Integration Procedures component.
- Mock responses of specific steps if the entity being tested is an Integration Procedure.
- Compare expected and actual results using an Assert Action for Integration Procedures component.
- Use the IDX Workbend Desktop to run Test Procedures.
- Review Integration Procedure Event Tracking data generated as a result of the tests.

After a Test Procedure finishes, its transaction is rolled back. This lets you run tests that create sObjects without affecting the database.

How you organize your Test Procedures is up to you. For example, you can test the same Data Mapper multiple times using different inputs, or you can test several different Data Mappers using the same Test Procedure.

## When to Mock Integration Procedure Components

When you use a Test Procedure to test another Integration Procedure, you can simulate, or mock, the responses of some of the components in the testing Integration Procedure or the Integration Procedure being tested. For example, you can mock a component that would normally retrieve a credit score, using a hard-coded score for testing. This has no effect on how the Integration Procedure normally runs when it isn't being tested.

To mock a component that returns a single value, scroll to the bottom of the Procedure Configuration and specify a Key/Value pair under Mock Responses Map. The Key must be the Name of a component, and the Value can be literal text or a merge field.

To mock a component with a more complex response, go to the Procedure Configuration and click **Edit as JSON**, then edit the `mockResponseMap` node. For example, the following JSON code mocks a Set Values component named `IfOtherState` that sets a `DefaultSalesTax` value:

`"mockResponseMap": {     "IfOtherState": {         "DefaultSalesTax": 0.06     } }`

The following component types must be mocked in the testing Integration Procedure or the Integration Procedure being tested. Mocking other component types is permitted but not required.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44980e142">
              <p style="margin-bottom:0;">Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44980e148">
              <p style="margin-bottom:0;">Reason for Mocking</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44980e142 ">
              <p style="margin-bottom:0;">Batch Action for Integration Procedures</p>
            </td>

            <td data-label="Reason for Mocking" class="slds-cell-wrap" style="vertical-align:top;" headers="d44980e148 ">
              <p>Because it runs asynchronously, the response isn't available.</p>
              <p style="margin-bottom:0;">If an Integration Procedure is called by a Test Procedure, any Batch
                Actions it includes are not invoked.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44980e142 ">
              <p style="margin-bottom:0;">DocuSign Envelope Action for Integration Procedures </p>
            </td>

            <td data-label="Reason for Mocking" class="slds-cell-wrap" style="vertical-align:top;" headers="d44980e148 ">
              <p style="margin-bottom:0;">The response to the delivered email isn't available.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44980e142 ">
              <p style="margin-bottom:0;">Email Action for Integration Procedures </p>
            </td>

            <td data-label="Reason for Mocking" class="slds-cell-wrap" style="vertical-align:top;" headers="d44980e148 ">
              <p style="margin-bottom:0;">The response to the delivered email isn't available.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44980e142 ">
              <p style="margin-bottom:0;">HTTP Action for Integration Procedures </p>
            </td>

            <td data-label="Reason for Mocking" class="slds-cell-wrap" style="vertical-align:top;" headers="d44980e148 ">
              <p style="margin-bottom:0;">Salesforce has specific requirements for&nbsp;<a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_restful_http_testing_httpcalloutmock.htm" target="_blank">testing HTTP callouts</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## HTTP Callouts in Called Apex Classes

If a Test Procedure or an Integration Procedure being tested includes a Remote Action, and the Apex class the Remote Action invokes includes an HTTP callout, then you must ensure that the HTTP callout isn't part of the test. To do this, edit the Apex class and enclose the HTTP callout in an `if (IntegrationProcedureService.isTest == false)` statement, for example:

```
if (IntegrationProcedureService.isTest == false) {
    HttpRequest request = new HttpRequest();
    request.setMethod('GET');
    request.setEndpoint('http://example.com');
        
    Http httpCall = new Http();
    HttpResponse response = httpCall.send(request);
}
```

- **[Workflow for Test Procedure Example (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_test_procedure_example.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Test Procedure tests a calculation performed by another Integration Procedure.