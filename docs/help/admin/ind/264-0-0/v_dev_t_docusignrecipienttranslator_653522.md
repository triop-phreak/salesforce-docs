---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9be312e6b3ee730518153df7ada7d81a906a23342acc42ff9cb29406067af422
title: DocuSignRecipientTranslator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_docusignrecipienttranslator_653522.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_docusignrecipienttranslator_653522.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22313a958355c50661e3f20a432918a0b2a55e723866a08728b57fdfdc3bd7dc
description: This interface enables you to override the default email translator to translate the email subject and message to a specified locale.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DocuSignRecipientTranslator

This interface enables you to override the default email translator to translate the email subject and message to a specified locale.

**Type**

Loosely typed

**Triggered when**

The interface is triggered when the emails are sent to all the recipients.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63888e46">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63888e52">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d63888e46 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d63888e52 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultDocuSignRecipientTranslator

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

getTranslatedEmailMsg

inputMap

Provided

Type: Map<string, object>

List of recipients, locales, and the emailSubject and emailMessage that was selected in the UI.

optionsMap

Not used

**Output Parameters**

outputMap

Required

List of recipients, locales, and the translated email subject and message.

**Sample Implementation**

```
public class DefaultDocuSignRecipientTranslator implements VlocityOpenInterface
{
    public Boolean invokeMethod(String methodName,
                                Map<String,Object> inputMap,
                                Map<String,Object> outputMap,
                                Map<String,Object> optionsMap)
    {
        Boolean success = true;
        try
        {
            if (methodName == 'getTranslatedEmailMsg')
            {
                getTranslatedEmailMsg(inputMap,outputMap,optionsMap);
            }
        }
        catch(Exception ex)
        {
            success = false;
            throw ex;
        }
        return success;
    }
    private void getTranslatedEmailMsg(Map<String,Object> inputMap,
                                       Map<String,Object> outputMap,
                                       Map<String,Object> optionsMap)
    {
        List<Object> recipients = (List<Object>)inputMap.get('recipients');
        String recipientType = (String)optionsMap.get('recipientType');
        //Go Over the recipients list and put the appropriate locale message
        //for each recipient.
        List<Object> translatedRecipientsList = new List<Object>();
        for (Object recipient: recipients)
        {
            Map<String, Object> recMap = (Map<String, Object>) recipient;
            //Translate and put the converted emailMessage and emailSubject text here
            translatedRecipientsList.add(recMap);
        }
        outputMap.put('recipients', translatedRecipientsList);
    }
}
```