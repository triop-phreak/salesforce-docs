---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8266ab45edf6350dfdee9f34d7d54e633c11ce14f596aa5517880cb74c1be6c8
title: E-Signature APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_esignature_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_esignature_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4fea02e5b80f1628474dcc191f1169e15602f82f95bd494ca53ed4c169b62cf
description: You can use the e-signature APIs independently to call the Salesforce Contracts functionalities without using the UI. These APIs are highly customizable. You can send one or more generated documents for e-signature. Your generated documents can be associated with either standard or custom objects.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# E-Signature APIs

You can use the e-signature APIs independently to call the Salesforce Contracts functionalities without using the UI. These APIs are highly customizable. You can send one or more generated documents for e-signature. Your generated documents can be associated with either standard or custom objects.

To know about the required permissions, refer to [Permission Sets For DocuSign](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_sets_for_docusign.htm&release=264.0.0&type=5 "The system admin must assign either the Contract Management (Salesforce Contracts) or DocGen permission set licenses to your user to send documents for e-signature. Non-Salesforce Contracts users must be assigned a DocGen license.").

To know about the Apex governor limits, refer to [Execution Governors and Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm).

For information on e-signature API's, see [E-signature Resources.](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/connect_resources_docgen_resources.htm)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38687e58">Method</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38687e61">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e58 ">getRecipients</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e61 ">
              <p>Use this method to view a list of document recipients.</p>
              <p>To add a custom logic via a custom class:</p>
              <ul>
                <li>
                  <p>Create a global Apex class that implements
                    ind_docgen_api.OpenInterface.</p>
                </li>

                <li>
                  <p>Add your logic inside the invokeMethod() method.</p>
                </li>

                <li>
                  <p>Add the class to your org.</p>
                </li>

                <li>
                  <p>Call the API using the customClass parameter in the URL. Example:
                  </p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">/connect/e-sign/recipients?sourceObjectId=&lt;sourceObjectId&gt;&amp;recipientSelector=&lt;recipientCustomClassName&gt;</code></pre>
                </li>

              </ul>
              <p>To customize how recipients are returned, implement the
                ind_docgen_api.OpenInterface interface in a global Apex class. Here’s a sample
                implementation that fetches all Contacts with the salutation "Mr.": </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>public class GetEsignRecipients implements ind_docgen_api.OpenInterface {

    private static final String ERROR_UNSUPPORTED = 'Unsupported method. Only method [getRecipients] is supported.';
    private static final String ERROR_NO_RECIPIENTS = 'Recipient data not found';

    public Boolean invokeMethod(String methodName, Map&lt;String, Object&gt; inputMap, Map&lt;String, Object&gt; outMap) {
        system.debug(inputMap);
        Boolean success;

        if (methodName == 'getRecipients') {
            success = getRecipients(inputMap, outMap);
        }  else {
            throw new CustomGetRecipientsException(ERROR_UNSUPPORTED);
        }

        System.debug('invokeMethod:outMap -&gt; ' + outMap);
        System.debug('invokeMethod:success -&gt; ' + success);
        return success;
    }

    private Boolean getRecipients(Map&lt;String, Object&gt; input, Map&lt;String, Object&gt; output) {
        Boolean success = false;

        Id sourceObjectId = (Id) input.get('sourceObjectId');
        
        List&lt;Map&lt;String, Object&gt;&gt; recipients = new List&lt;Map&lt;String, Object&gt;&gt;();
        
        Map&lt;String, Object&gt; recipient = new Map&lt;String, Object&gt;();
        recipient.put('name', 'John Peter');
        recipient.put('email', 'johnxxxx@gmail.com');
        recipient.put('id', '1');
        
        Map&lt;String, Object&gt; additionalFields = new Map&lt;String, Object&gt;();
        additionalFields.put('routingOrder', '1');
        additionalFields.put('routingNumber', '1');
        additionalFields.put('signerRole', 'signer1'); // Add the signerRole like signer1, signer2 etc... (Case Sensitive)
        additionalFields.put('recipientType','Signer'); // Case Sensitive
        additionalFields.put('recipientLocale','English (U.S.)');
        //We need to send recipientLocale as same as What we see in the Salesforce UI While Manually Adding Recipient Locale 
        recipient.put('additionalFields', additionalFields);
        recipients.add(recipient);    
             
        output.put('recipients', recipients);
        
        success = true;
        System.debug('getRecipients:output -&gt; ' + output);
        System.debug('getRecipients:success -&gt; ' + success);
        
        return success;

    }
    
    class CustomGetRecipientsException extends Exception {

    }
}</code></pre>
              <p>recipientSelector and sourceObjectId are optional parameters. The sourceObjectId
                parameter is passed as input to the apex class and consumed as required.</p>
              <p>To configure the custom class using metadata, add a record in the Electronic
                Signature Configuration object with these values:</p>
              <ul>
                <li>
                  <p>Vendor: Docusign</p>
                </li>

                <li>
                  <p>Group Type: Group Type</p>
                </li>

                <li>
                  <p>Config Type: Recipients Custom class</p>
                </li>

                <li>
                  <p>Config Value: Your custom class name. &gt;.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e58 ">getDocuments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e61 ">
              <p>Use this method to view a list of documents sent for e-signature. </p>
              <p>If the IsAssociatedWithClm parameter is:</p>
              <ul>
                <li>
                  <p>true – the API fetches contract documents.</p>
                </li>

                <li>
                  <p>false – the API fetches documents only from Notes and Attachments.</p>
                </li>

              </ul>
              <p>To add a custom logic via a custom class:</p>
              <ul>
                <li>
                  <p>Create a global Apex class that implements
                    ind_docgen_api.OpenInterface.</p>
                </li>

                <li>
                  <p>Add your logic inside the invokeMethod() method.</p>
                </li>

                <li>
                  <p>Add the class to your org.</p>
                </li>

                <li>
                  <p>Call the API using the customClass parameter in the URL. Example: </p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">/connect/e-sign/documents?sourceObjectId=&lt;sourceObjectId&gt;&amp;documentSelector=&lt;customClassName&gt;</code></pre>
                </li>

              </ul>
              <p>To customize how documents are returned for eSignature, implement the
                ind_docgen_api.OpenInterface interface in a global Apex class. Here’s an example
                implementation that fetches documents from ContentVersion records linked to the
                given sourceObjectId:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>public class GetEsignDocuments implements ind_docgen_api.OpenInterface {
    private static final String ERROR_UNSUPPORTED = 'Unsupported method. Only method [getDocuments] is supported.';

    public Boolean invokeMethod(String methodName, Map&lt;String, Object&gt; request, Map&lt;String, Object&gt; outMap) {
        Boolean success = true;
        if (methodName == 'getDocuments') {
            success = executeAction(request, outMap);
        } else {
             throw new CustomGetDocumentsException(ERROR_UNSUPPORTED);
         }
        return success;
    }

    private Boolean executeAction(Map&lt;String, Object&gt; inputMap, Map&lt;String, Object&gt; outMap) {
        Boolean success = false;
        System.debug('getDocuments:inputMap -&gt; ' + inputMap);
        Id contractId = (Id)inputMap.get('sourceObjectId');
        
        // Fetch contract master document
        ContentDocument contentDocument = getMasterContractDocument(contractId);
        
        List&lt;Map&lt;String, Object&gt;&gt; documents = new List&lt;Map&lt;String, Object&gt;&gt;();
        Map&lt;String, Object&gt; document = new Map&lt;String, Object&gt;();
        document.put('fileExtension', contentDocument.FileExtension);
        document.put('name',contentDocument.Title);
        String contentVersionId = Id.valueOf(contentDocument.LatestPublishedVersionId);
        document.put('sourceId', contentVersionId);
        document.put('sourceType','Content');
        
        Map&lt;String, String&gt; additionalFields = new Map&lt;String, String&gt;();
        additionalFields.put('documentId', '1');
        document.put('additionalFields', additionalFields);
        documents.add(document);
        outMap.put('documents', documents);

        success = true;
        System.debug('getDocuments:outMap -&gt; ' + outMap);
        System.debug('getDocuments:success -&gt; ' + success);
        return success;
    }
    
    private ContentDocument getMasterContractDocument(Id contractId) {
        // Fetch latest contract document version
        ContractDocumentVersion latestCdv = [SELECT Id FROM ContractDocumentVersion WHERE contractId=:contractId ORDER BY VersionNumber DESC LIMIT 1];
        
        // Fetch latest contendocumentId associated with latest contract document version
        ContractDocVerContentDoc contractDoc = [SELECT ContentDocumentId FROM ContractDocVerContentDoc WHERE ContractDocumentVersionId=:latestCdv.Id LIMIT 1];
        
        // Load content document details
        ContentDocument contentDocument = [SELECT FileExtension, FileType, Id, LatestPublishedVersionId, Title FROM ContentDocument WHERE Id=:contractDoc.ContentDocumentId LIMIT 1];
        return contentDocument;    
    }

    class CustomGetDocumentsException extends Exception {

    }
}</code></pre>
              <p>documentSelector is an optional parameter.</p>
              <p>To configure the custom class using metadata, add a record in the Electronic
                Signature Configuration object with these values:</p>
              <ul>
                <li>
                  <p>Vendor: Docusign</p>
                </li>

                <li>
                  <p>Group Type: Group Type</p>
                </li>

                <li>
                  <p>Config Type: Documents Custom class</p>
                </li>

                <li>
                  <p>Config Value: Your custom class name.</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">You don't need to pass the custom class name in the API URL.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e58 ">getNotificationSettings</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e61 ">
              <p>Use this method to view reminder and expiration notification settings. The
                sourceObjectId is a mandatory parameter that returns the respective notification
                settings for an object.</p>
              <p>The API reads the notification settings from these configuration settings:</p>
              <ul>
                <li>
                  <p>If only the DocGen permissions are enabled, the API reads the notification
                    settings from the Electronic Signature Envelope Config setting.</p>
                </li>

                <li>
                  <p>If both the DocGen and CLM (Salesforce Contracts) permissions are enabled,
                    and the object type is contract, then API reads the notification settings from
                    the Contract Type Config settings.</p>
                </li>

                <li>
                  <p>If both the DocGen and CLM (Salesforce Contracts) permissions are enabled,
                    and the object type is not contract, the API reads the notification settings
                    from the Electronic Signature Envelope Config settings.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e58 ">sendEnvelope</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e61 ">Use this method to enable a new DocuSign transaction. </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e58 ">voidEnvelope</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e61 ">Use this method to expire or void envelopes associated with an object. </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e58 ">updateEnvelope</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38687e61 ">Use this method to send an ad hoc request to DocuSign to update the envelope
              status. </td>

          </tr>
        </tbody>
      </table>