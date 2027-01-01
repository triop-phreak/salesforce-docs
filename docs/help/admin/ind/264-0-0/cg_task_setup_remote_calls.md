---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc3133c18b531f4103cb26eb63dca558e908781862f939f29724a25da6694bd7
title: Set Up Remote API Calls for the Consumer Goods Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_setup_remote_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_setup_remote_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30bb97e7ead2b5a60dbee7f23e3f60c105564388775fe466371415d2e6bb2094
description: The Consumer Goods offline mobile app supports remote calls over REST API. This integration of the CG Cloud offline mobile app with Salesforce and external endpoints configured via Salesforce provides sales reps access to real-time data. RemoteCalls API supports only JSON format response. Customizers can use this capability to implement data integration projects specific to their business requirements.
products:
  - Consumer Goods
release: "264"
---
# Set Up Remote API Calls for the Consumer Goods Offline Mobile App

The Consumer Goods offline mobile app supports remote calls over REST API. This integration of the CG Cloud offline mobile app with Salesforce and external endpoints configured via Salesforce provides sales reps access to real-time data. RemoteCalls API supports only JSON format response. Customizers can use this capability to implement data integration projects specific to their business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18445e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18445e61 ">To set up remote calls over REST API</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18445e61 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

To enable remote calls from the app, configure the `RemoteCalls.remoteApiCallAsync` API in Visual Studio (VS) Code based Modeler. You can define the flow of how the app consumes the data collected from the endpoint and renders it on the UI by configuring business logic contracts in your customization project. The framework triggers the remote API call only when the CG Cloud offline mobile app is online.

RemoteCalls API supports only JSON format response.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note These APIs are governed by Apex REST API limits.

Add and authorize a remote site with the HTTP base URL of the Apex endpoint in Salesforce. Configure access permissions and then implement and test the endpoint to ensure that it’s secure and functions correctly. Configure business logic contracts in your customization project in VS Code based Modeler and define the `remoteApiCallAsync` API with the request payload.

## Authorize External Endpoint URL

1. From Setup, find and select **Remote Site Settings**.
2. Click **New Remote Site**.
3. In Remote Site Name, enter RemoteAPI.
4. In Remote Site URL, enter the URL for the remote site. For example, www.examplewebsite.com.
5. To allow access to the remote site irrespective of whether the user’s connection is over HTTP or HTTPS, select the **Disable Protocol Security** checkbox. When selected, Salesforce can pass data from an HTTPS session to an HTTP session, and vice versa.
    
    Select this checkbox only after you review all security implications.
6. If needed, enter a description of the site.
7. Click **Save** to complete registration, or click **Save & New** to save your work and register another site.

## Create an Endpoint

Consumer Goods Cloud offline mobile app supports remote calls only with Salesforce endpoints (Apex-based REST API calls). All standard Apex governor limits apply to Apex REST classes.

1. Log in to Salesforce as admin.
2. From Setup, click **Developer Console**.
3. In Developer Console, from the File menu, select **New**.
4. Click **Apex Class**.
5. In the class name, enter RemoteAPI and then click **OK**.
6. Implement your custom business logic in your VS Code based Modeler workspace to invoke REST API in this class.
    
    Here’s a sample of GET and POST requests:
    
    ```
    @RestResource(urlMapping='/remoteapi/*')
    global with sharing class RemoteAPI {
        @HttpGet
        global static void getData() {
            // new HTTP request to external end point
            Http http = new Http();
            HttpRequest request = new HttpRequest();
            request.setEndpoint('https://www.examplewebsite.com');
            request.setMethod('GET');
            HttpResponse responseFromRemoteSite = http.send(request);
            String data = responseFromRemoteSite.getBody();
            System.debug(data);
            
            // Prepare response
            RestResponse res = RestContext.response;
            res.addHeader('Content-Type', 'application/json');
            res.responseBody = Blob.valueOf(data);
            res.statusCode = responseFromRemoteSite.getStatusCode();
        }
        
        
        @HttpPost
        global static void postData() {
            String requestBody = RestContext.request.requestBody.toString();
            
            // new HTTP request to external end point
            Http http = new Http();
            HttpRequest request = new HttpRequest();
            request.setEndpoint('https://www.examplewebsite.com');
            request.setMethod('POST');
            request.setHeader('Content-Type', 'application/json');
            request.setBody(requestBody);
            HttpResponse responseFromRemoteSite = http.send(request);
            String data = responseFromRemoteSite.getBody();
            System.debug(data);
            
            RestResponse res = RestContext.response;
            res.addHeader('Content-Type', 'application/json');
            res.responseBody = Blob.valueOf(data);
        }
    }
    ```

## Configure Remote API Access Permission

To access the new API from VS Code based Modeler, grant sales reps access to the newly created remote API.

1. Log in to Salesforce as admin.
2. From Setup, find and select Permission Sets in the Quick Find box, then click **Permission Sets**.
3. In Users, go to Permission Sets and select **CGCloud Sales User** or **CGCloud Retail Sales User**.
4. On the permission set page, under Apps, select **Apex Class Permissions**.
5. Edit Apex Class Access and add <namespace>.RemoteAPI to Enabled Apex Classes.
6. Save your changes.

## Post Configuration Tasks

Test the endpoints by using an API testing tool. On successful testing, define the `remoteApiCallAsync` API in your customization project.

The definition must contain all mandatory parameters for GET and POST. Here are a few `remoteApiCallAsync` sample definitions.

Sample GET requests:

- `RemoteCalls.remoteCallApiAsync({path:'/remoteapi'})`
- `RemoteCalls.remoteCallApiAsync({ path:'/remoteapi', method: "GET" })`

Sample POST request:

`RemoteCalls.remoteCallApiAsync({ path:'/remoteapi', method: "POST", data: {} })`

If your endpoint is deployed in a namespace, include the namespace in the business logic URL. For example, if the deployed REST endpoint URL is `<instanceURL>/services/apexrest/cgcloud/remoteapi`, configure the business logic URL to call `remoteApiCallAsync` with `/cgcloud/remoteapi` as path parameter.