---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e8284b0df0a81a671b5118a492cfa0ac9dc8257b57c3876333d756bfec16f5c
title: Custom Input and Output for Omnistudio Data Mappers in Omnistudio for Managed Packages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_custom_input_and_output_for_dataraptors_in_omnistudio_for_vlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_custom_input_and_output_for_dataraptors_in_omnistudio_for_vlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1411251649268b172662dd1f3e4db03a70a37dcab9cbcf225bd5cd3c03f5fb08
description: For the managed package runtime, by default, Data Mappers handle JSON and XML data. To handle other data formats, you can configure a Data Mapper to use a custom input or output that you implement is a custom class. For example, you can define a Data Mapper Transform that accepts CSV-formatted data and outputs it as JSON.
products:
  - Omnistudio
release: "264"
---
# Custom Input and Output for Omnistudio Data Mappers in Omnistudio for Managed Packages (Managed Package)

For the managed package runtime, by default, Data Mappers handle JSON and XML data. To handle other data formats, you can configure a Data Mapper to use a custom input or output that you implement is a custom class. For example, you can define a Data Mapper Transform that accepts CSV-formatted data and outputs it as JSON.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

In Summer '21 and later versions of Omnistudio for Managed Packages, you have the option to implement the Callable interface instead of VlocityOpenInterface2.

Options are as follows:

- Data Mapper Load: Custom input (output is always a Salesforce object)
- Data Mapper Transform: Custom input and output
- Data Mapper Extract: Custom input and output

To configure a Data Mapper to use a custom input or output, set its type to Custom. Then specify the class that contains the serialize and deserialize methods that perform the operation. The following table shows properties for a Data Mapper Transform configured with a custom input and output.

| Property | Value |
| --- | --- |
| Data Mapper Interface Name | Custom Serialization Transform |
| Interface Type | Transform |
| Input Type | Custom |
| Custom Input Class | CSVProcessor |
| Output Type | Custom |
| Custom Output Class | CSVProcessor |

For ease of mapping, you can paste sample input into the Expected Input and Expected Output panes.

To create the logic required to custom input and output, you must define a custom class that implements VlocityOpenInterface2. For custom output, implement the serialize method. For custom input, implement the deserialize method. You can’t rename the input and output parameters.

The following example shows the basic structure of a customer serialization and deserialization class.

```
global with sharing class VlocityPreprocessorClassExample implements VlocityOpenInterface2 {
    global Object invokeMethod(String methodName, Map<String,Object> input, Map<String,Object> output, Map<String,Object> options) {
        if (methodName == 'serialize') {
            return serialize(input, output);
        }
        else if (methodName == 'deserialize') {
            return deserialize(input, output);
        }
        return false;
    }
    /*
        Serializes Apex objects into JSON content. Return String json
    */
    global Boolean serialize(Map<String, Object> input, Map<String, Object> output) {
        String jsonString = '';            
        // code
        output.put('output', jsonString); // JSON String
        return true;
    }
    /*
        Deserializes the specified JSON string into collections of primitive data types. Return Object ((Map<String, Object>))
    */
    global Boolean deserialize(Map<String, Object> input, Map<String, Object> output) {
        Map<String, Object> returnMap = new Map<String, Object>();
        // code
        output.put('output', returnMap); // ---> collections of primitive data types Map<String, Object>, List<Map<String, Object>>()
        return true;
    }
}
```

The following example serializes and deserializes CSV data.

```
global with sharing class VlocityCSVProcessor implements vlocity_ins.VlocityOpenInterface2
   {
   global Object invokeMethod(String methodName, Map<String,Object> input, Map<String,Object> output, Map<String,Object> options)
   {
   System.debug('METHOD NAME >>> ' + methodName);
       if (methodName == 'deserialize')
       {
           return deserialize(input, output);
       }
       return false;
   }
   /*
   Example Output: 'Column2,Column1\nvalue0,value1.0\nvalue0.1,value1.1';
   */
   /*
   Deserializes the specified JSON string into collections of primitive data types. Return Object ((Map<String, Object>))
   Input: 'Column2,Column1\nvalue0,value1.0\nvalue0.1,value1.1';
   Output:
   [
       {
           "Column1Test": "value1.0",
           "Column2Test": "value0"
       },
       {
           "Column1Test": "value1.1sl",
           "Column2Test": "value0.1"
       }
   ]
   */
        public class csvInput {
            @AuraEnabled
            public string VersionData;
        }
        global Boolean deserialize(Map<String, Object> input, Map<String, Object> output)
   {
       System.debug(input);
       System.debug(input.get('input'));
       System.debug(input.toString());
       //csvInput s = (csvInput)JSON.deserialize((string)input.get('input'), csvInput.class);
       Object data = input.get('input');
       csvInput s;
       if(data instanceof String) {
           s = (csvInput)JSON.deserialize(String.valueOf(data), csvInput.class);
       } else { // try to preserve the source formatting
           s = (csvInput)JSON.deserialize(JSON.serialize(data), csvInput.class);
       }
       Blob decodedInputBlob = System.EncodingUtil.base64Decode(s.VersionData);
       String decodedCsvString = decodedInputBlob.toString();
       Object inputValue = decodedCsvString;
       System.debug(inputValue);
       if (inputValue != null && inputValue InstanceOf String)
       {
           List<String> valueSet = ((String)inputValue).split('\n');
           List<Map<String, String>> csvList = new List<Map<String, String>>();
           List<String> columns = new List<String>();
           for (Integer i = 0; i < valueSet.size(); i++)
           {
               String value = valueSet[i];
               if (String.isBlank(value))
               {
                   continue;
               }
               if (i == 0)
               {
                   List<String> valSet = value.split(',');
                   for (Integer y = 0; y < valSet.size(); y++)
                   {
                       columns.add(valSet[y]);
                   }
               }
               else
               {
                   List<String> valSet = value.split(',');
                   if (columns.size() >= valSet.size())
                   {
                       Map<String, String> rows = new Map<String, String>();
                       for (Integer z = 0; z < valSet.size(); z++)
                       {
                           rows.put(columns[z], valSet[z]);
                       }
                       csvList.add(rows);
                   }
               }
           }
           output.put('output', csvList);
           //Map<String, Object> returnMap = new Map<String, Object>();
           //output.put('output', returnMap);
           System.debug(output);
           return True;
       }
       return False;
   }
}
```

For example, suppose your CSV file has this content:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284862e184">
            <p style="margin-bottom:0;">Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284862e190">
            <p style="margin-bottom:0;">Email</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284862e196">
            <p style="margin-bottom:0;">Phone</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284862e184 ">
            <p style="margin-bottom:0;">Mary Baker</p>
          </td>

          <td data-label="Email" class="slds-cell-wrap" style="vertical-align:top;" headers="d284862e190 ">
            <p style="margin-bottom:0;">mbaker@example.com</p>
          </td>

          <td data-label="Phone" class="slds-cell-wrap" style="vertical-align:top;" headers="d284862e196 ">
            <p style="margin-bottom:0;">415-555-3331</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284862e184 ">
            <p style="margin-bottom:0;">Joe Baker</p>
          </td>

          <td data-label="Email" class="slds-cell-wrap" style="vertical-align:top;" headers="d284862e190 ">
            <p style="margin-bottom:0;">jbaker@example.com</p>
          </td>

          <td data-label="Phone" class="slds-cell-wrap" style="vertical-align:top;" headers="d284862e196 ">
            <p style="margin-bottom:0;">415-555-3332</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284862e184 ">
            <p style="margin-bottom:0;">Russell Baker</p>
          </td>

          <td data-label="Email" class="slds-cell-wrap" style="vertical-align:top;" headers="d284862e190 ">
            <p style="margin-bottom:0;">rbaker@example.com</p>
          </td>

          <td data-label="Phone" class="slds-cell-wrap" style="vertical-align:top;" headers="d284862e196 ">
            <p style="margin-bottom:0;">415-555-3333</p>
          </td>

        </tr>
      </tbody>
    </table>

The example CSVProcessor class converts it to this JSON input:

```
[ 
  {
    "Name": "Mary Baker",
    "Email": "mbaker@example.com",
    "Phone": "415-555-3331"
  },
  {
    "Name": "Joe Baker",
    "Email": "jbaker@example.com",
    "Phone": "415-555-3332"
  },
  {
    "Name": "Russell Baker",
    "Email": "rbaker@example.com",
    "Phone": "415-555-3333"
  }
]
```