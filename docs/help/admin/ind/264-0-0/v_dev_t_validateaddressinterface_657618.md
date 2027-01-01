---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16de9d50799a08178c4f456f87fc14e5bec2249dbcb1ea8d75b28d052b615bcb
title: ValidateAddressInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_validateaddressinterface_657618.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_validateaddressinterface_657618.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09478c744934d443361d1d0df97377043d409efffa98a82358ab8e8476ed8bad
description: Validates street addresses.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ValidateAddressInterface

Validates street addresses.

**Type**

Loosely typed

**Triggered When**

The ValidateAddressInterface is triggered when the AddressValidationComponent loads. The AddressValidationComponent is a Visualforce component.

**Called In**

The ValidationAddressInterface is called in `ValidationAddressComponentController`.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97504e68">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97504e74">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d97504e68 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d97504e74 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map input, Map output, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultValidateAddressImplementationDefaultValidateAddressImplementation is an empty implementation that returns the value TRUE.

**Other Implementations**

ValidateAddressImplementationValidateAddressImplementation uses the Google Maps API to validate the passed address.

**Input Parameters**

methodName

Required

Type: String

The name of the method to execute, for example, validateAddress

input

Required

Type: Map<String, Object>

The input map includes addressToValidate, a comma-delimited address string.

**Output Parameters**

options

Required

Type: Map<String, Object>

Null

output

Type: Map<String, Object>

The output map includes validAddresses, of type List<Map<String, String>>. Each List Item Map must contain the following:

- `streetNumber`
- `streetName`
- `city`
- `state`
- `country`
- `postalCode`

**Sample Implementation**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The following code does not include a namespace. You must change any referenced package component to refer to the appropriate namespace.

```
global abstract class SampleValidateAddressImplementation implements VlocityOpenInterface
{
   private static final string APIAddress = 'https://maps.googleapis.com/maps/api/geocode/';
   private static final string APIResponseType = 'json';
   global Boolean invokeMethod(string methodName, Map<string, object> input, Map<string, object> output, Map<string, object> options)
   {
      if(methodName.equals('validateAddress'))
      {
         return validateAddress(input, output, options);
      }
      return false;
   }
   public Boolean validateAddress(Map<string, object> inputMap, Map<string, object> outputMap, Map<string, object> optionsMap)
   {
      string response = null;
      if(inputMap.get('addressToValidate') != null)
      {
         response = getCalloutResponseContents(buildCalloutURL(string.valueOf(inputMap.get('addressToValidate'))));
         parseResponse(response);
      }
      outputMap.put('validAddresses', parseResponse(response));
      return true;
   }
   private List<Map<string, string>> parseResponse(string response)
   {
      List<Map<string, string>> validAddresses = new  List<Map<string, string>>();
      if(APIResponseType == 'json')
      {
         Map<string, object> jsonResponse = (Map<string, object>)JSON.deserializeUntyped(response);
         if((string)jsonResponse.get('status') == 'OK')
         {
            for(object entry: (List<object>)jsonResponse.get('results'))
            {
               Map<string, object> addressEntry = (Map<string, object>)entry;
               Map<string, string> addressEntries = new  Map<string, string>();
               addressEntries.put('formattedAddress', string.valueOf(addressEntry.get('formatted_address')));
               addressEntries.put('streetNumber', '');
               addressEntries.put('streetName', '');
               addressEntries.put('city', '');
               addressEntries.put('state', '');
               addressEntries.put('country', '');
               addressEntries.put('postalCode', '');
               for(object addressComponent: (List<object>)addressEntry.get('address_components'))
               {
                  Map<string, object> component = (Map<string, object>)addressComponent;
                  Set<string> types = new  Set<string>();
                  List<object> componentType = (List<object>)component.get('types');
                  for(object typeObject: (List<object>)component.get('types'))
                  {
                     types.add(string.valueOf(typeObject));
                  }
                  if(types.contains('street_number'))
                  {
                     addressEntries.put('streetNumber', string.valueOf(component.get('long_name')));
                  }
                  else if(types.contains('route'))
                  {
                     addressEntries.put('streetName', string.valueOf(component.get('long_name')));
                  }
                  else if(types.contains('locality'))
                  {
                     addressEntries.put('city', string.valueOf(component.get('long_name')));
                  }
                  else if(types.contains('administrative_area_level_1'))
                  {
                     addressEntries.put('state', string.valueOf(component.get('long_name')));
                  }
                  else if(types.contains('country'))
                  {
                     addressEntries.put('country', string.valueOf(component.get('long_name')));
                  }
                  else if(types.contains('postal_code'))
                  {
                     addressEntries.put('postalCode', string.valueOf(component.get('long_name')));
                  }
               }
               validAddresses.add(addressEntries);
            }
            return validAddresses;
         }
         else
         {
            return null;
         }
      }
      else
      {
         return null;
      }
   }
   private string buildCalloutURL(string address)
   {
      return APIAddress + APIResponseType + '?address=' + address.replaceAll(' ', '+');
   }
   public string getCalloutResponseContents(string url)
   {
      // Instantiate a new http object
      Http h = new  Http();
      // Instantiate a new HTTP request, specify the method (GET) as well as the endpoint
      HttpRequest req = new  HttpRequest();
      req.setEndpoint(url);
      req.setMethod('GET');
      // Send the request, and return a response
      HttpResponse res = h.send(req);
      return res.getBody();
   }
}
```