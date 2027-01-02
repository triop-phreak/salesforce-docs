---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 701ca0e749e0a3c8eca7364733a2a6a2277f041d4da511cb6f210e810693a574
title: DescribeQuickActionResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describequickactionresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describequickactionresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4717d2f90ee37f39683366d94db656fc33da25c5492c6b1f1f8b066864548928
products:
  - Salesforce Platform
---

# DescribeQuickActionResult

Returns an array of DescribeQuickActionResult objects.

The `describeQuickActions()` call returns an array of DescribeQuickActionResult objects. Each DescribeQuickActionResult object represents a quick action for a specified object.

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
      <code>actionEnumOrId</code>
    </td>
    <td>
      string
    </td>
    <td>
      The unique ID for the action. If the action doesn’t have an ID, its API name is used.
      <p>
        This field is available in API version 35.0 and later.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>canvasApplicationName</code>
    </td>
    <td>
      string
    </td>
    <td>
      The name of your Canvas application, if you use it.
    </td>
  </tr>
  <tr>
    <td>
      <code>colors</code>
    </td>
    <td>
      <a href="https://developer.salesforce.com/docs/platform/api/guide/sforce_api_calls_describecolor.md" title="DescribeColor contains color metadata information for a tab.">DescribeColor</a>
      []
    </td>
    <td>
      Array of color information. Each color is associated with a theme.
      <p>
        This field is available in API version 29.0 and later.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>defaultValues</code>
    </td>
    <td>
      <a href="#describequickactiondefaultvalue">DescribeQuickActionDefaultValue</a>
      []
    </td>
    <td>
      The action’s default values.
    </td>
  </tr>
  <tr>
    <td>
      <code>height</code>
    </td>
    <td>
      int
    </td>
    <td>
      The height in pixels of the action pane.
    </td>
  </tr>
  <tr>
    <td>
      <code>iconName</code>
    </td>
    <td>
      string
    </td>
    <td>
      Name of icon used for the action. If a custom icon is not used, this value will not be set.
    </td>
  </tr>
  <tr>
    <td>
      <code>iconUrl</code>
    </td>
    <td>
      string
    </td>
    <td>
      URL of icon used for the action. This icon URL corresponds to the 32x32 icon used for the current Salesforce theme, introduced in Spring ‘10, or the custom icon, if there is one.
    </td>
  </tr>
  <tr>
    <td>
      <code>icons</code>
    </td>
    <td>
      <a href="https://developer.salesforce.com/docs/platform/api/guide/sforce_api_calls_describeicon.md" title="DescribeIcon contains icon metadata information for a tab.">DescribeIcon</a>
      []
    </td>
    <td>
      Array of icons. Each icon is associated with a theme.
      <p>
        If no custom icon was associated with the quick action and the quick action creates a specific object, the icons will correspond to the icons used for the created object. For example, if the quick action creates an Account, the icon array will contain the icons used for Account.
      </p>
      <p>
        If a custom icon was associated with the quick action, the array will contain that custom icon.
      </p>
      <p>
        This field is available in API version 29.0 and later. API version 32.0 and later returns different icons than in earlier API versions.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>label</code>
    </td>
    <td>
      string
    </td>
    <td>
      Label of the action.
    </td>
  </tr>
  <tr>
    <td>
      <code>layout</code>
    </td>
    <td>
      <a href="https://developer.salesforce.com/docs/platform/api/guide/sforce_api_calls_describelayout_describelayoutresult.md#describelayoutsection">DescribeLayoutSection</a>
    </td>
    <td>
      The section of the layout where the action resides.
    </td>
  </tr>
  <tr>
    <td>
      <code>lightningComponentBundleId</code>
    </td>
    <td>
      ID
    </td>
    <td>
      If
      <code>type</code>
      is
      <code>LightningComponent</code>
      , the ID of the Lightning component bundle called by the action.
      <p>
        This field is available in API version 38.0 and later.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>lightningComponentBundleName</code>
    </td>
    <td>
      string
    </td>
    <td>
      If
      <code>type</code>
      is
      <code>LightningComponent</code>
      , the name of the Lightning component bundle called by the action.
      <p>
        This field is available in API version 38.0 and later.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>miniIconUrl</code>
    </td>
    <td>
      string
    </td>
    <td>
      The icon’s URL. This icon URL corresponds to the 16x16 icon used for the current Salesforce theme, introduced in Spring ’10, or the custom icon, if there is one.
    </td>
  </tr>
  <tr>
    <td>
      <code>name</code>
    </td>
    <td>
      string
    </td>
    <td>
      Name of the action.
    </td>
  </tr>
  <tr>
    <td>
      <code>contextSobjectType</code>
    </td>
    <td>
      string
    </td>
    <td>
      The object used for the action. Named
      <code>sourceSobjectType</code>
      in version 29.0 and earlier.
    </td>
  </tr>
  <tr>
    <td>
      <code>showQuickActionVfHeader</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      Whether or not the Visualforce quick action header and footer should be shown. If set to
      <code>false</code>
      , then both the header containing the quick action title and the footer containing the Save and Cancel buttons aren’t displayed.
    </td>
  </tr>
  <tr>
    <td>
      <code>targetParentField</code>
    </td>
    <td>
      string
    </td>
    <td>
      The parent object type of the action. Links the target object to the parent object. For example, use Account if the target object is Contact and the parent object is Account.
    </td>
  </tr>
  <tr>
    <td>
      <code>targetRecordTypeId</code>
    </td>
    <td>
      ID
    </td>
    <td>
      The record type of the target record.
    </td>
  </tr>
  <tr>
    <td>
      <code>targetSobjectType</code>
    </td>
    <td>
      string
    </td>
    <td>
      The action’s target object type.
    </td>
  </tr>
  <tr>
    <td>
      <code>type</code>
    </td>
    <td>
      string
    </td>
    <td>
      The action’s type. Valid values are:
      <ul>
        <li>
          <p>
            <code>Canvas</code>
          </p>
        </li>
        <li>
          <p>
            <code>Create</code>
          </p>
        </li>
        <li>
          <p>
            <code>Flow</code>
            (This value is available as a Beta in API version 41.0 and later)
          </p>
        </li>
        <li>
          <p>
            <code>LightningComponent</code>
            (This value is available in API version 38.0 and later.)
          </p>
        </li>
        <li>
          <p>
            <code>LogACall</code>
          </p>
        </li>
        <li>
          <p>
            <code>Post</code>
          </p>
        </li>
        <li>
          <p>
            <code>SendEmail</code>
            (This value is available in API version 31.0 and later.)
          </p>
        </li>
        <li>
          <p>
            <code>SocialPost</code>
          </p>
        </li>
        <li>
          <p>
            <code>Update</code>
          </p>
        </li>
        <li>
          <p>
            <code>VisualforcePage</code>
          </p>
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <code>visualforcePageName</code>
    </td>
    <td>
      string
    </td>
    <td>
      If
      <code>type</code>
      is Visualforce, the page name of the associated page for the action.
    </td>
  </tr>
  <tr>
    <td>
      <code>visualforcePageUrl</code>
    </td>
    <td>
      string
    </td>
    <td>
      If
      <code>type</code>
      is Visualforce, the URL of the associated page for the action.
    </td>
  </tr>
  <tr>
    <td>
      <code>width</code>
    </td>
    <td>
      int
    </td>
    <td>
      If a custom action is created, this is the width in pixels of the action pane.
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

## DescribeQuickActionDefaultValue

Represents the default values of fields to use in default layouts.

| Name           | Type   | Description                                     |
| -------------- | ------ | ----------------------------------------------- |
| `defaultValue` | string | The value of the auto-populated default action. |
| `field`        | string | The field name of the action.                   |

## DescribeLayoutSection

Represents a section of a [DescribeLayout](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayout) and consists of one or more columns and one or more rows (an array of [DescribeLayoutRow](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutrow)).

| Name                    | Type                | Description                                                                                                                                                                                       |
| ----------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `columns`               | int                 | Number of columns in this DescribeLayoutSection.                                                                                                                                                  |
| `heading`               | string              | Heading text (label) for this DescribeLayoutSection.                                                                                                                                              |
| `layoutRows`            | DescribeLayoutRow[] | Array of one or more [DescribeLayoutRow](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutrow) objects.                                                                      |
| `parentLayoutId`        | ID                  | The ID of the layout upon which this DescribeLayoutSection resides. This field is available in API version 35.0 and later.                                                                        |
| `rows`                  | int                 | Number of rows in this DescribeLayoutSection.                                                                                                                                                     |
| `tabOrder`              | string              | Indicates the tab order for the fields in the section in the edit view. Valid values are:<ul><li>LeftToRight</li><li>TopToBottom</li></ul> This field is available in API version 31.0 and later. |
| `useCollapsibleSection` | boolean             | Indicates whether this DescribeLayoutSection is a collapsible section, also known as a “twistie” (`true`), or not (`false`).                                                                      |
| `useHeading`            | boolean             | Indicates whether to display the `heading` (`true`) or not (`false`).                                                                                                                             |

## DescribeLayoutRow

Represents a row in a [DescribeLayoutSection](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutsection). A DescribeLayoutRow consists of one or more [DescribeLayoutItem](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutitem) objects. For each DescribeLayoutRow, a DescribeLayoutItem refers either to a specific field or to an “empty” DescribeLayoutItem (a DescribeLayoutItem that contains no [DescribeLayoutComponent](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutcomponent) objects). An empty DescribeLayoutItem can be returned when a given DescribeLayoutRow is sparse (for example, containing more fields on the right column than on the left column). Where there are gaps in the layout, an empty DescribeLayoutItem is returned as a placeholder.

| Name          | Type                                                                                               | Description                                                                                                                                                                                                     |
| ------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `layoutItems` | [DescribeLayoutItem](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutitem)[] | Refers to either a specific field or to an empty LayoutItem (a LayoutItem that contains no [DescribeLayoutComponent](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutcomponent) objects). |
| `numItems`    | int                                                                                                | Number of `layoutItems`. This information is redundant but, due to a bug in a popular SOAP toolkit, was required to avoid serialization problems.                                                               |

## DescribeLayoutItem

Represents an individual item in a [DescribeLayoutRow](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutrow). A DescribeLayoutItem consists of a set of components ([DescribeLayoutComponent](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutcomponent)), each of which is either a field or a separator. For most fields on a layout, there is only one component per layout item. However, in a display-only view, the DescribeLayoutItem might be a composite of the individual fields (for example, an address can consist of street, city, state, country, and postal code data). On the corresponding edit view, each component of the address field would be split up into separate DescribeLayoutItems.

| Name                | Type                      | Description                                                                                                                                                                                                                           |
| ------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `editable`          | boolean                   | Indicates whether this DescribeLayoutItem can be edited (`true`) or not (`false`). This field is available in API version 30.0 and below. It was replaced by the `editableForNew` and `editableForUpdate` fields in API version 31.0. |
| `editableForNew`    | boolean                   | Indicates whether a new DescribeLayoutItem can be edited when creating a new record (`true`) or not (`false`). This field is available in API version 31.0 and later.                                                                 |
| `editableForUpdate` | boolean                   | Indicates whether an existing DescribeLayoutItem can be edited when editing a record (`true`) or not (`false`). This field is available in API version 31.0 and later.                                                                |
| `label`             | string                    | Label text for this DescribeLayoutItem.                                                                                                                                                                                               |
| `layoutComponents`  | DescribeLayoutComponent[] | [DescribeLayoutComponent](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutcomponent) for this DescribeLayoutItem.                                                                                               |
| `placeholder`       | boolean                   | Indicates whether this DescribeLayoutItem is a placeholder (`true`) or not (`false`). If `true`, then this DescribeLayoutItem is blank.                                                                                               |
| `required`          | boolean                   | Indicates whether this DescribeLayoutItem is required (`true`) or not (`false`). This is useful to know if, for example, you wanted to render required fields in a contrasting color (such as red).                                   |

## DescribeLayoutComponent

Represents the smallest unit in a layout—a field or a separator. To reference a field for display, a client application uses the following notation to reference a field in the [describeSObjects()](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobjects.md) call: `LayoutComponent.fieldName`.

In API version 31.0 and later, DescribeLayoutComponent is extended with FieldLayoutComponent if both the [DescribeLayoutComponent](#describelayoutcomponent) value is `Field`, and the field being described is either the compound field `Address` or the compound field `Person Name`.

| Name           | Type                | Description                                                                                                                                                                    |
| -------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `displayLines` | int                 | The number of vertical lines displayed for a field in the edit view. Applies to `textarea` and multi-select picklist fields.                                                   |
| `tabOrder`     | int                 | Indicates the tab order for the item in the row.                                                                                                                               |
| `type`         | LayoutComponentType | The [LayoutComponentType](#layoutcomponenttype) for this LayoutComponent.                                                                                                      |
| `value`        | string              | Value of this LayoutComponent. The name of the field if the LayoutComponentType value is `Field`. The API name of the canvas app if the LayoutComponentType value is `Canvas`. |

## LayoutComponentType

Represents the type for a [DescribeLayoutComponent](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutcomponent).Contains one of these values:

- `AnalyticsCloud`—A CRM Analytics dashboard on the page layout. Available in API version 34.0 and later.
- `Canvas`—A canvas component on the page layout. This layout component type is available in API version 31.0 and later.
- `CustomLink`—A custom link on the page layout.
- `EmptySpace`—A blank space on the page layout.
- `ExpandedLookup`—An Expanded Lookup component in the Mobile Cards section of the page layout.
- `Field`—Field name. A mapping to the `name` field on the [describeSObjectResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobject-result.md).
- `ReportChart`—A report chart on the page layout.
- `SControl`—Reserved for future use.
- `Separator`—Separator character, such as a semicolon (:) or slash (/).
- `VisualforcePage`—A Visualforce component on the page layout.
