---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaf5975ea8c925802dff1edf1f52ffa2441ea1deea8d0526da211a4a5875bab0
title: Custom Input and Output for Omnistudio Data Mappers in Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_custom_input_and_output_for_dataraptors_in_omnistudio_47987.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_custom_input_and_output_for_dataraptors_in_omnistudio_47987.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eac364e708699cb84711dbfbc87e233c4f9cf2bb713c01ce852e07b4417430ce
description: By default, Data Mappers handle JSON and XML data. To handle other data formats, you can configure a Data Mapper to use a custom input or output that you implement is a custom class. For example, you can define a Data Mapper Transform that accepts CSV-formatted data and outputs it as JSON.
products:
  - Omnistudio
release: "264"
---
# Custom Input and Output for Omnistudio Data Mappers in Omnistudio

By default, Data Mappers handle JSON and XML data. To handle other data formats, you can configure a Data Mapper to use a custom input or output that you implement is a custom class. For example, you can define a Data Mapper Transform that accepts CSV-formatted data and outputs it as JSON.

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

To create the logic required to custom input and output, you must define a custom class that implements Callable. For custom output, implement the serialize method. For custom input, implement the deserialize method. You can’t rename the input and output parameters.

The following example shows the basic structure of a customer serialization and deserialization class.

```
global with sharing class PreprocessorClassExample implements Callable {
   public Object call(String action, Map<String, Object> args) {

        Map<String, Object> input = (Map<String, Object>)args.get('input');
        Map<String, Object> output = (Map<String, Object>)args.get('output');
        Map<String, Object> options = (Map<String, Object>)args.get('options');

        return invokeMethod(action, input, output, options);
    }
    private Object invokeMethod(String methodName, Map<String,Object> input, Map<String,Object> output, Map<String,Object> options) {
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
global with sharing class CSVProcessor implements Callable {
    public Object call(String action, Map<String, Object> args) {

        Map<String, Object> input = (Map<String, Object>)args.get('input');
        Map<String, Object> output = (Map<String, Object>)args.get('output');
        Map<String, Object> options = (Map<String, Object>)args.get('options');

        return invokeMethod(action, input, output, options);
   }
   private Object invokeMethod(String methodName, Map<String,Object> input, Map<String,Object> output, Map<String,Object> options)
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13099e161">
            <p style="margin-bottom:0;">Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13099e167">
            <p style="margin-bottom:0;">Email</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13099e173">
            <p style="margin-bottom:0;">Phone</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13099e161 ">
            <p style="margin-bottom:0;">Mary Baker</p>
          </td>

          <td data-label="Email" class="slds-cell-wrap" style="vertical-align:top;" headers="d13099e167 ">
            <p style="margin-bottom:0;">mbaker@example.com</p>
          </td>

          <td data-label="Phone" class="slds-cell-wrap" style="vertical-align:top;" headers="d13099e173 ">
            <p style="margin-bottom:0;">415-555-3331</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13099e161 ">
            <p style="margin-bottom:0;">Joe Baker</p>
          </td>

          <td data-label="Email" class="slds-cell-wrap" style="vertical-align:top;" headers="d13099e167 ">
            <p style="margin-bottom:0;">jbaker@example.com</p>
          </td>

          <td data-label="Phone" class="slds-cell-wrap" style="vertical-align:top;" headers="d13099e173 ">
            <p style="margin-bottom:0;">415-555-3332</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13099e161 ">
            <p style="margin-bottom:0;">Russell Baker</p>
          </td>

          <td data-label="Email" class="slds-cell-wrap" style="vertical-align:top;" headers="d13099e167 ">
            <p style="margin-bottom:0;">rbaker@example.com</p>
          </td>

          <td data-label="Phone" class="slds-cell-wrap" style="vertical-align:top;" headers="d13099e173 ">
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