---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95e62061b338dc966957028dfee1b86c414bd2ce9e8de817f92e8d1f3ab350aa
title: Sample Apex Code for a Custom Function in Omnistudio for Managed Packages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_sample_apex_code_for_a_custom_function_in_vlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_sample_apex_code_for_a_custom_function_in_vlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afb123d90fa1e588176aae00bdafa447cd148277356c263ecccfa2fed302f923
description: For the managed package runtime, an Apex class implements methods for three custom functions in Omnistudio for Managed Packages. Integration Procedures and Omnistudio Data Mappers can use these functions to convert a list to an array, replace one character with another, or reformat phone numbers. The class and invokeMethod of custom functions must be global.
products:
  - Omnistudio
release: "264"
---
# Sample Apex Code for a Custom Function in Omnistudio for Managed Packages (Managed Package)

For the managed package runtime, an Apex class implements methods for three custom functions in Omnistudio for Managed Packages. Integration Procedures and Omnistudio Data Mappers can use these functions to convert a list to an array, replace one character with another, or reformat phone numbers. The class and `invokeMethod` of custom functions must be global.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

This code applies if you use Omnistudio for Managed Packages.

## The toObjArray function

The first custom function, `toObjArray`, converts a list of values without keys to an array of values with keys. The function signature is:

```
FUNCTION('MyCustomFunctions', 'toObjArray', LIST(%inputlist%), %key%)
```

If the key is `item` and the input list is:

```
{
  "myinputlist": [
    "abc",
    "def"
  ]
}
```

The result is:

```
{
  "myoutputarray": [
    {
      "item": "abc"
    },
    {
      "item": "def"
    }
  ]
}
```

## The replace function

The second function, `replace`, replaces a character in a string with another character. The function signature is:

```
FUNCTION('MyCustomFunctions', 'replace', %inputstring%, %toreplace%, %replacewith%)
```

If the input string is `my-param-name`, the character to replace is `-`, and the character to replace it with is `_`, the result is `my_param_name`.

## The phoneNumberFormatting function

The third function, `phoneNumberFormatting`, converts a phone number to the format `(nnn) nnn-nnnn`. The number must have no country code, a 3-digit area code, a 3-digit exchange, and an overall length of at least 9 digits. The function signature is:

```
FUNCTION('MyCustomFunctions', 'phoneNumberFormatting', %phone%)
```

If the input is `123.456.7890`, `123-456-7890`, or `1234567890`, the result is `(123) 456-7890`.

## The Apex class

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

This Omnistudio for Managed Packages class implements `vlocity_cmt.VlocityOpenInterface`. The class could instead implement the `Callable` interface, which is used by Omnistudio with the standard runtime. See [Sample Apex Code for a Custom Function](https://help.salesforce.com/s/articleView?id=sf.os_sample_apex_code_for_a_custom_function_57569.htm&language=en_US) in Salesforce Help for Omnistudio.

```
global class MyCustomFunctions implements vlocity_cmt.VlocityOpenInterface
{

    /*
     * input  - arguments - List<Object> of arguments passed to the function
     * output - result    - The function supports single Object values, List<Object>,
     *                      or Map<String, Object>
     */
               
    public Object call(String action, Map<String, Object> args)
    {
        Map<String, Object> input = (Map<String, Object>) args.get('input');
        Map<String, Object> output = (Map<String, Object>) args.get('output');
        Map<String, Object> options = (Map<String, Object>) args.get('options');
        return invokeMethod(action, input, output, options);
    }
               
    global Boolean invokeMethod(String methodName, Map<String, Object> inputs, Map<String,
        Object> output, Map<String, Object> options)
    {
        if (methodName == 'toObjArray') {
            List<Object> arguments = (List<Object>) inputs.get('arguments');
            output.put('result', convert(arguments));
        } else if (methodName == 'replace') {
            List<Object> arguments = (List<Object>) inputs.get('arguments');
            output.put('result', replace(arguments));
        } else if (methodName == 'phoneNumberFormatting') {
            List<Object> arguments = (List<Object>) inputs.get('arguments');
            output.put('result', phoneNumberFormatting(arguments));
        }
        return true;
    }
               
    private LIST<Map<String, Object>> convert(List<Object> arguments)
    {
        try {
            LIST<Map<String, Object>> result = new LIST<Map<String, Object>>();
            Map<String,Object> inputlist = (Map<String, Object>) arguments[0];
            String key = (String) arguments[1];
            List<Object> listofElements = (List<Object>) inputlist.get('VLOCITY-FORMULA-LIST');
            for (Object str : listofElements) {
                result.add(new Map<String, Object>{key => str});
            }
            return result;
        } catch(Exception e) {
            return new LIST<Map<String, Object>>(); 
        }
    }
               
    private String replace(List<Object> arguments)
    {
        String result = '';
        String inputlist = (String) arguments[0];
        String toreplace = (String) arguments[1];
        String replaceby = (String) arguments[2];
        result = inputlist.replaceAll(toreplace, replaceby);
        return result;
    }
               
    public string phoneNumberFormatting(List<Object> arguments)
    {
        String Phoneno = arguments[0] + '';
        String formattedPhone = Phoneno.replaceAll('[^0-9+]', '');
        String NewFormat;
        if (String.isNotBlank(formattedPhone) && formattedPhone.length() >= 9) {
            String first = formattedPhone.subString(0, 3);
            String second = formattedPhone.subString(3, 6);
            String third = formattedPhone.subString(6);
            NewFormat = '(' + first + ')' + ' ' + second + '-' + third;
        }
        return NewFormat;
    }
               
 }
```