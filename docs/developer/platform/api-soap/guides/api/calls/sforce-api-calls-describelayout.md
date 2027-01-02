---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 746f88f43cf8a0a97ae2f03f3f450b352c2067a9fe8bb45f9fbd76d47d6d8e97
title: describeLayout()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describelayout.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2f5edd1a24b7337531e5958a75ae896a28f69a18b9be6849b1cfd6b44bf8f18
products:
  - Salesforce Platform
---

# describeLayout()

Retrieves metadata about page layouts for the specified object type.

## Syntax

```java
DescribeLayoutResult = connection.describeLayout(string sObjectType, string layoutName, ID recordTypeID[]);
```

## Usage

Use this call to retrieve information about the layout (presentation of data to users) for a given object type. This call returns metadata about a given page layout, such as the detail page layout, the edit page layout, and the record type mappings. For additional information, see “Page Layouts” in Salesforce Help .

Generally, user profiles have one layout associated with each object. In Enterprise, Unlimited, and Performance Editions, user profiles can have multiple layouts per object, where each layout is specific to a given record type. This call returns metadata for multiple layouts, if applicable.

Layouts can be further customized in standard objects that have defined named layouts, which are separate from the primary layout for both the profile and the record type. One example of named layouts is the UserAlt layout defined on the User object, which is consumed in the Salesforce mobile app instead of the primary User layout. New layout names can only be defined by Salesforce, but customization of named layouts is controlled by administrators in the same way as primary layouts.

If you supply a null value for [`recordTypeIds`](#arguments), all the layouts for that user are returned, instead of just the layouts for each specified record type. The same layout can be associated with multiple record types for the user’s profile, in which case there would only be one layout returned.

**note:** This call is an advanced API call that is typically used only by partners who have written custom page rendering code for generating output on a specialized device (for example, on PDAs) and need to examine the layout details of an object before rendering the page output.

Use this procedure to describe layouts:

1.  To display a detail page or edit page for a record that exists, a client application first gets the [`recordTypeIds`](#arguments) from the record, then it finds the layoutId associated with that [`recordTypeIds`](#arguments) (through recordTypeMapping), and finally it uses that layout information to render the page.
2.  To display the create version of an edit page, a client application first determines whether more than one record type is available and, if so, presents the user with a choice. After a record type has been chosen, then the client application uses the layout information to render the page. It uses the picklist values from the [RecordTypeMapping](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#recordtypemapping) to display valid picklist values for picklist fields.
3.  A client application can access the labels for the layout, using the [DescribeLayoutResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md).

These restrictions apply to person account record types:

- [`describeLayout()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout.md) for version 7.0 and below returns the default business account record type as the default record type even if the tab default is a person account record type. In version 8.0 and after, it’s always the tab default.
- [`describeLayout()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout.md) for version 7.0 and below doesn’t return any person account record types.

For more information about person account record types, see [Person Account Record Types](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_guidelines_personaccounts.htm).

## Sample Code—Java

This sample shows how to get the layouts of an Account sObject. It calls `describeLayout()` with the name of the sObject type to describe. It doesn’t specify record type IDs as a third argument, which means that layouts for all record types are returned if record types are defined in your org for the specified sObject. After getting the layout, the sample writes the number of detail and edit sections found and their headings. Next, it iterates through each edit layout section and retrieves its components.



```codesegment
public void describeLayoutSample(){
  try {
      String objectToDescribe = "Account";
      DescribeLayoutResult dlr =
          connection.describeLayout(objectToDescribe, null, null);
      System.out.println("There are " + dlr.getLayouts().length +
          " layouts for the " + objectToDescribe + " object."
      );

      // Get all the layouts for the sObject
      for(int i = 0; i < dlr.getLayouts().length; i++) {
        DescribeLayout layout = dlr.getLayouts()[i];
        DescribeLayoutSection[] detailLayoutSectionList =
          layout.getDetailLayoutSections();
        System.out.println(" There are " +
          detailLayoutSectionList.length +
            " detail layout sections");
        DescribeLayoutSection[] editLayoutSectionList =
          layout.getEditLayoutSections();
        System.out.println(" There are " +
          editLayoutSectionList.length +
          " edit layout sections");

        // Write the headings of the detail layout sections
        for(int j = 0; j < detailLayoutSectionList.length; j++) {
          System.out.println(j +
              " This detail layout section has a heading of " +
              detailLayoutSectionList[j].getHeading());
        }

        // Write the headings of the edit layout sections
        for(int x = 0; x < editLayoutSectionList.length; x++) {
          System.out.println(x +
              " This edit layout section has a heading of " +
              editLayoutSectionList[x].getHeading());
        }

        // For each edit layout section, get its details.
        for(int k = 0; k < editLayoutSectionList.length; k++) {
          DescribeLayoutSection els =
            editLayoutSectionList[k];
          System.out.println("Edit layout section heading: " +
              els.getHeading());
          DescribeLayoutRow[] dlrList = els.getLayoutRows();
            System.out.println("This edit layout section has " +
                dlrList.length + " layout rows.");
            for(int m = 0; m < dlrList.length; m++) {
              DescribeLayoutRow lr = dlrList[m];
              System.out.println(" This row has " +
                  lr.getNumItems() + " layout items.");
              DescribeLayoutItem[] dliList = lr.getLayoutItems();
              for(int n = 0; n < dliList.length; n++) {
                DescribeLayoutItem li = dliList[n];
                if ((li.getLayoutComponents() != null) &&
                  (li.getLayoutComponents().length > 0)) {
                  System.out.println("\tLayout item " + n +
                      ", layout component: " +
                      li.getLayoutComponents()[0].getValue());
                }
                else {
                System.out.println("\tLayout item " + n +
                      ", no layout component");
                }
              }
            }
         }
      }

      // Get record type mappings
      if (dlr.getRecordTypeMappings() != null) {
        System.out.println("There are " +
            dlr.getRecordTypeMappings().length +
            " record type mappings for the " +
            objectToDescribe + " object"
        );
      } else {
        System.out.println(
            "There are no record type mappings for the " +
            objectToDescribe + " object."
        );
      }
    } catch (ConnectionException ce) {
      ce.printStackTrace();
    }
}
```

## Sample Code—C

This sample shows how to get the layouts of an Account sObject. It calls `describeLayout()` with the name of the sObject type to describe. It doesn’t specify record type IDs as a third argument, which means that layouts for all record types are returned if record types are defined in your org for the specified sObject. After getting the layout, the sample writes the number of detail and edit sections found and their headings. Next, it iterates through each edit layout section and retrieves its components.



```codesegment
public void describeLayoutSample()
{
    try
    {
        String objectToDescribe = "Account";
        DescribeLayoutResult dlr =
            binding.describeLayout(objectToDescribe, null, null);
        Console.WriteLine("There are " + dlr.layouts.Length +
            " layouts for the " + objectToDescribe + " object."
        );

        // Get all the layouts for the sObject
        for (int i = 0; i < dlr.layouts.Length; i++)
        {
            DescribeLayout layout = dlr.layouts[i];
            DescribeLayoutSection[] detailLayoutSectionList =
                layout.detailLayoutSections;
            Console.WriteLine(" There are " +
                detailLayoutSectionList.Length +
                " detail layout sections");
            DescribeLayoutSection[] editLayoutSectionList =
                layout.editLayoutSections;
            Console.WriteLine(" There are " +
                editLayoutSectionList.Length +
                " edit layout sections");

            // Write the headings of the detail layout sections
            for (int j = 0; j < detailLayoutSectionList.Length; j++)
            {
                Console.WriteLine(j +
                    " This detail layout section has a heading of " +
                    detailLayoutSectionList[j].heading);
            }

            // Write the headings of the edit layout sections
            for (int x = 0; x < editLayoutSectionList.Length; x++)
            {
                Console.WriteLine(x +
                    " This edit layout section has a heading of " +
                    editLayoutSectionList[x].heading);
            }

            // For each edit layout, get its details.
            for (int k = 0; k < editLayoutSectionList.Length; k++)
            {
                DescribeLayoutSection els =
                    editLayoutSectionList[k];
                Console.WriteLine("Edit layout section heading: " +
                        els.heading);
                DescribeLayoutRow[] dlrList = els.layoutRows;
                Console.WriteLine("This edit layout section has " +
                        dlrList.Length + " layout rows.");
                for (int m = 0; m < dlrList.Length; m++)
                {
                    DescribeLayoutRow lr = dlrList[m];
                    Console.WriteLine(" This row has " +
                        lr.numItems + " layout items.");
                    DescribeLayoutItem[] dliList = lr.layoutItems;
                    for (int n = 0; n < dliList.Length; n++)
                    {
                        DescribeLayoutItem li = dliList[n];
                        if ((li.layoutComponents != null) &&
                                (li.layoutComponents.Length > 0))
                        {
                            Console.WriteLine("\tLayout item " + n +
                                    ", layout component: " +
                                li.layoutComponents[0].value);
                        }
                        else
                        {
                            Console.WriteLine("\tLayout item " + n +
                                    ", no layout component");
                        }
                    }
                }
            }

            // Get record type mappings
            if (dlr.recordTypeMappings != null)
            {
                Console.WriteLine("There are " +
                    dlr.recordTypeMappings.Length +
                    " record type mappings for the " +
                    objectToDescribe + " object");
            }
            else
            {
                Console.WriteLine(
                    "There are no record type mappings for the " +
                    objectToDescribe + " object.");
            }
        }
    }
    catch (SoapException e)
    {
        Console.WriteLine("An unexpected error has occurred: " +
            e.Message + "\n" + e.StackTrace);
    }
}
```

## Arguments

<sfdocstbl><table>

<col>
</col>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Name
    </th>
    <th>
      Type
    </th>
    <th>
      Description
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <code>sObjectType</code>
    </td>
    <td>
      string
    </td>
    <td>
      The specified value must be a valid object for your organization. If the object is a person account, specify Account, or if it is a person contact, specify Contact.
    </td>
  </tr>
  <tr>
    <td>
      <code>layoutName</code>
    </td>
    <td>
      string
    </td>
    <td>
      The specified value must be a valid named layout for this object. Layout names are obtained from <code>namedLayoutInfos</code> in DescribeSObjectResult. The entity name is not valid because the primary layout is not considered “named.”
    </td>
  </tr>
  <tr>
    <td>
      <code>recordTypeIds</code>
    </td>
    <td>
      <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435330">ID</a>
      []
    </td>
    <td>
      <p>
        Optional parameter restricts the layout data returned to the specified record types.
      </p>
      <p>
        To retrieve the layout for the primary record type, specify the value
        <code>012000000000000AAA</code>
        for the
        <a href="#arguments"><code>recordTypeIds</code></a>
        regardless of the object. This value is returned in the
        <a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_describesobjects_describesobjectresult.htm#recordtypeinfo_in_describesobjectresult"><code>recordTypeInfos</code></a>
        for the primary record type in the
        <a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_describesobjects_describesobjectresult.htm">DescribeSObjectResult</a>
        . A SOQL query returns a null value, not
        <code>012000000000000AAA</code>
        .
      </p>
      <p>
        For information on IDs, see
        <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616">ID Field Type</a>
        .
      </p>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

## Response

[DescribeLayoutResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md)

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm#i1421599)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm#i1421680)

**See Also**

- [API Call Basics](https://developer.salesforce.com/docs/platform/api/guide/calls.md)
- [https://developer.salesforce.com/page/Sample_SOAP_Messages](https://developer.salesforce.com/page/Sample_SOAP_Messages)
