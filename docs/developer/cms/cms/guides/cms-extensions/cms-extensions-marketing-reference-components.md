---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa5b56fdb4d7e666c3f4ee5f9872627cb9b88a4ca1771de6455a410b1154cd27
title: "Reference: Component Properties and JSON Structures"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-extensions/cms-extensions-marketing-reference-components.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-extensions-marketing-reference-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d4ec28faa5aa66adf4e4b0c4e2bea514a4dc2e9ad9632930b3c0674c941619b
products:
  - Salesforce CMS
---
# Reference: Component Properties and JSON Structures

When building an extension for marketing content, you may need to reference the properties or JSON structure of a component. The properties and JSON structures of each component compatible with extensions are described in this topic.

## Button

A component that enables an action when clicked. Possible actions include submitting a form, opening a landing page or other web page, or initiating an email.

**Fully Qualified Name (FQN)**: `lightning__button`

### Properties

The `lightning__button` contains these properties.

| Property                        | Type                      | Description                                                                                                                                                                            |
| :------------------------------ | :------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lightning:borderRadius`        | `borderRadiusType`        | Shape and radius of the component border                                                                                                                                               |
| `lightning:borderWidth`         | `borderWidthType`         | Width of the component border                                                                                                                                                          |
| `lightning:buttonColorGroup`    | `buttonColorGroupType`    | Button color scheme. This is connected to the button type (sfdc_cms:styleGroup). If a brand is selected for the marketing content, this color scheme is also inherited from the brand. |
| `lightning:customCss`           | `cssRulesType`            | An array of CSS rules. Each CSS rule consists of a selector and a declaration block.                                                                                                   |
| `lightning:horizontalAlignment` | `horizontalAlignmentType` | Horizontal alignment. Possible values include left, center, right, or justify.                                                                                                         |
| `lightning:margin`              | `spacingType`             | Component margin                                                                                                                                                                       |
| `lightning:padding`             | `spacingType`             | Component padding                                                                                                                                                                      |
| `lightning:typography`          | `typographyType`          | Font of the text in the component                                                                                                                                                      |
| `sfdc_cms:styleGroup`           | `buttonStyleGroupType`    | The type of the button. Can be Primary, Secondary, or Tertiary.                                                                                                                        |
| `text`                          | `TextType`                | Button text                                                                                                                                                                            |
| `url`                           | `urlType`                 | URL that links the button to an external website, an email address, or a phone number. Use https://, mailto:, or tel: to begin the URL.                                                |
| `width`                         | `widthType`               | Width of the button                                                                                                                                                                    |

### Example

This example shows the JSON structure for a `lightning__button` component.

```json
{
  "id": "782ae2ac-5dfb-4374-98ab-4dccef4fb01f",
  "type": "block",
  "definition": "lightning/actionButton",
  "attributes": {
    "sfdc_cms:styleGroup": "{!$brand.buttonStyleGroup.primary}",
    "lightning:buttonColorGroup": "{!$brand.buttonStyleGroup.primary.lightning:buttonColorGroup}",
    "lightning:typography": "{!$brand.buttonStyleGroup.primary.lightning:typography}",
    "lightning:margin": "{!$brand.spacing.none}",
    "lightning:padding": "{!$brand.buttonStyleGroup.primary.lightning:padding}",
    "lightning:horizontalAlignment": "center",
    "lightning:borderRadius": "{!$brand.buttonStyleGroup.primary.lightning:borderRadius}",
    "lightning:borderWidth": "{!$brand.buttonStyleGroup.primary.lightning:borderWidth}",
    "width": "auto",
    "text": "Button"
  }
}
```

## Column

A subsection of a Section component. Columns are available only within a Section component, and they divide the component into side-by-side columns.

**Fully Qualified Name (FQN):** `lightning__column`

### Properties

The `lightning__column` contains these properties.

| Property                      | Type                    | Description                                                                                                                                                                        |
| :---------------------------- | :---------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `columnWidth`                 | `integerType`           | Width of the column                                                                                                                                                                |
| `lightning:backgroundImage`   | `backgroundImageType`   | Background image of the Section component that contains the column                                                                                                                 |
| `lightning:borderRadius`      | `borderRadiusType`      | Shape and radius of the component border                                                                                                                                           |
| `lightning:borderWidth`       | `borderWidthType`       | Width of the component border                                                                                                                                                      |
| `lightning:colorScheme`       | `colorSchemeType`       | Column color scheme. This is inherited from the section that contains the column. If a brand is selected for the marketing content, this color scheme is inherited from the brand. |
| `lightning:customCss`         | `cssRulesType`          | An array of CSS rules. Each CSS rule consists of a selector and a declaration block.                                                                                               |
| `lightning:margin`            | `spacingType`           | Component margin                                                                                                                                                                   |
| `lightning:padding`           | `spacingType`           | Component padding                                                                                                                                                                  |
| `lightning:verticalAlignment` | `verticalAlignmentType` | Vertical alignment. This can be Top, Middle, or Bottom.                                                                                                                            |

### Example

This example shows the JSON structure for a `lightning__column` component.

```json
{
  "id": "43920ec2-d0b9-49f3-8de9-4cd1131a08fa",
  "type": "block",
  "definition": "lightning/column",
  "attributes": {
    "columnWidth": 12,
    "lightning:colorScheme": "{!$brand.colorScheme}",
    "lightning:margin": "{!$brand.spacing.none}",
    "lightning:padding": "{!$brand.spacing.xSmall}",
    "lightning:borderRadius": "{!$brand.borderRadius.square}",
    "lightning:borderWidth": "{!$brand.borderWeight.none}",
    "lightning:verticalAlignment": "top"
  },
  "children": []
}
```

## Divider

A horizontal line that visually separates components or sections in marketing content.

**Fully Qualified Name (FQN):** `lightning__divider`

### Properties

The `lightning__divider` contains these properties.

| Property                        | Type                      | Description                                                                                                                      |
| :------------------------------ | :------------------------ | :------------------------------------------------------------------------------------------------------------------------------- |
| `lightning:colorGroup`          | `colorGroupType`          | Line color. If a brand is selected for the content, this color is inherited from the brand.                                      |
| `lightning:customCss`           | `cssRulesType`            | An array of CSS Rules. Each CSS rule consists of a selector and a declaration block.                                             |
| `lightning:horizontalAlignment` | `horizontalAlignmentType` | Horizontal alignment. Possible values include left, center, right, or justify.                                                   |
| `lightning:padding`             | `spacingType`             | Component padding                                                                                                                |
| `lineStyle`                     | `textType`                | Line style. Possible values include solid, dashed, or dotted.                                                                    |
| `lineWeight`                    | `dimensionType`           | Line weight                                                                                                                      |
| `lineWidth`                     | `dimensionType`           | Width of the line across the content body. This can be a percentage of the entire content body width (0–100%), or a value in px. |

### Example

This example shows the JSON structure for a `lightning__divider` component.

```json
{
              "id": "10804f55-a30c-482a-9740-75c24960009e",
              "type": "block",
              "definition": "lightning/divider",
              "attributes": {
                "lineWeight": {
                  "value": 1,
                  "unit": "px"
                },
                "lineWidth": {
                  "value": 100,
                  "unit": "%"
                },
                "lightning:colorGroup": {
                  "backgroundColor": "{!$brand.colorScheme.root}",
                  "textColor": "{!$brand.colorScheme.contrast}",
                  "linkColor": "{!$brand.colorScheme.primaryAccent}",
                  "borderColor": "{!$brand.colorScheme.neutral}"
                },
                "lightning:padding": {
                  "top": {
                    "value": 8,
                    "unit": "px"
                  },
                  "bottom": {
                    "value": 8,
                    "unit": "px"
                  },
                  "left": {
                    "value": 0,
                    "unit": "px"
                  },
                  "right": {
                    "value": 0,
                    "unit": "px"
                  }
                },
                "lightning:horizontalAlignment": "center",
                "lineStyle": "solid"
              }
            }
}
```

## Heading

A text-based component that can be used to title marketing content or introduce a section.

**Fully Qualified Name (FQN)**: `lightning__heading`

### Properties

The `lightning__heading` component contains these properties.

| Property                 | Type               | Description                                                                                                              |
| :----------------------- | :----------------- | :----------------------------------------------------------------------------------------------------------------------- |
| `align`                  | `textType`         | Text alignment. Possible values include left, center, right, or justify.                                                 |
| `level`                  | `integerType`      | Heading HTML tag. Headings enhance content readability and boost search engine optimization (SEO) for web pages.         |
| `lightning:borderRadius` | `borderRadiusType` | Shape and radius of the component border                                                                                 |
| `lightning:borderWidth`  | `borderWidthType`  | Width of the component border                                                                                            |
| `lightning:colorGroup`   | `colorGroupType`   | Component color scheme. If a brand is selected for the marketing content, this color scheme is inherited from the brand. |
| `lightning:customCss`    | `cssRulesType`     | CSS Rules is an array of CSS rules, each CSS rule consists a selector and a declaration block                            |
| `lightning:margin`       | `spacingType`      | Component margin                                                                                                         |
| `lightning:padding`      | `spacingType`      | Component padding                                                                                                        |
| `lightning:typography`   | `typographyType`   | Font of the text in the component                                                                                        |
| `text`                   | `richTextType`     | The text in the heading                                                                                                  |
| `url`                    | `urlType`          | Link the heading to a URL.                                                                                               |

### Example

This example shows the JSON structure for a `lightning__heading` component.

```json
{
  "id": "4845e304-88b7-4847-9d2f-e8b078bb8021",
  "type": "block",
  "definition": "lightning/heading",
  "attributes": {
    "lightning:typography": "{!$brand.typography.heading.heading3}",
    "lightning:colorGroup": {
      "backgroundColor": "{!$brand.colorScheme.root}",
      "textColor": "{!$brand.colorScheme.contrast}",
      "linkColor": "{!$brand.colorScheme.primaryAccent}",
      "borderColor": "{!$brand.colorScheme.neutral}"
    },
    "lightning:padding": "{!$brand.spacing.none}",
    "lightning:margin": "{!$brand.spacing.none}",
    "lightning:borderRadius": "{!$brand.borderRadius.square}",
    "lightning:borderWidth": "{!$brand.borderWeight.none}",
    "level": 3,
    "align": "left",
    "text": "Heading Example"
  }
}
```

## HTML

A component for entering custom HTML code in the body of marketing content.

**Fully Qualified Name (FQN):** `lightning__html`

### Properties

The `lightning__html` component contains these properties.

| Property                 | Type               | Description                                                                                                              |
| :----------------------- | :----------------- | :----------------------------------------------------------------------------------------------------------------------- |
| `lightning:borderRadius` | `borderRadiusType` | Shape and radius of the component border                                                                                 |
| `lightning:borderWidth`  | `borderWidthType`  | Width of the component border                                                                                            |
| `lightning:colorGroup`   | `colorGroupType`   | Component color scheme. If a brand is selected for the marketing content, this color scheme is inherited from the brand. |
| `lightning:padding`      | `spacingType`      | Component padding                                                                                                        |
| `lightning:margin`       | `spacingType`      | Component margin                                                                                                         |
| `rawHtml`                | `htmlType`         | The text body of the HTML component. It contains HTML code.                                                              |

### Example

This example shows the JSON structure for a `lightning__html` component.

```json
{
  "id": "1d9773c4-48de-4ead-a381-99601c027832",
  "type": "block",
  "definition": "lightning/html",
  "attributes": {
    "lightning:colorGroup": {
      "backgroundColor": "{!$brand.colorScheme.root}",
      "textColor": "{!$brand.colorScheme.contrast}",
      "linkColor": "{!$brand.colorScheme.primaryAccent}",
      "borderColor": "{!$brand.colorScheme.neutral}"
    },
    "lightning:padding": "{!$brand.spacing.none}",
    "lightning:margin": "{!$brand.spacing.none}",
    "lightning:borderRadius": "{!$brand.borderRadius.square}",
    "lightning:borderWidth": "{!$brand.borderWeight.none}"
  }
}
```

## Image

A component that contains an image from Salesforce CMS or from a URL.

**Fully Qualified Name (FQN)**: `lightning__image`

### Properties

The `lightning__image` component contains these properties.

| Property                        | Type                      | Description                                                                                                                                                                               |
| :------------------------------ | :------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `imageCaption`                  | `textType`                | Caption for the image. When included, it appears below the image.                                                                                                                         |
| `imageFitConfig`                | `objectType`              | The width of the image. This can be a percentage of the entire content body width (0–100%), or a value in px.                                                                             |
| `imageInfo`                     | `imageType`               | Defines the structural requirements for rendering the image. These properties are nested within the attributes object and control the image source, location, and accessibility behavior. |
| `linkUrl`                       | `urlType`                 | Link the image to an external website, an email address, or a phone number. Use https://, mailto:, or tel: to begin the URL.                                                              |
| `lightning:borderRadius`        | `borderRadiusType`        | Shape and radius of the component border                                                                                                                                                  |
| `lightning:borderWidth`         | `borderWidthType`         | Width of the component border                                                                                                                                                             |
| `lightning:colorGroup`          | `colorGroupType`          | Component color scheme. If a brand is selected for the marketing content, this color scheme is inherited from the brand.                                                                  |
| `lightning:customCss`           | `cssRulesType`            | An array of CSS rules. Each CSS rule consists of a selector and a declaration block.                                                                                                      |
| `lightning:horizontalAlignment` | `horizontalAlignmentType` | Horizontal alignment. Possible values include left, center, right, or justify.                                                                                                            |
| `lightning:margin`              | `spacingType`             | Component margin                                                                                                                                                                          |
| `lightning:padding`             | `spacingType`             | Component padding                                                                                                                                                                         |
| `lightning:typography`          | `typographyType`          | Font of the image caption                                                                                                                                                                 |

### Example

This example shows the JSON structure for a `lightning__image` component.

```json
{
  "id": "1d8f443d-ea0d-45cd-a18b-f5d5408a1ef8",
  "type": "block",
  "definition": "lightning/image",
  "attributes": {
    "lightning:padding": "{!$brand.spacing.none}",
    "lightning:margin": "{!$brand.spacing.none}",
    "lightning:horizontalAlignment": "center",
    "lightning:typography": "{!$brand.typography.paragraph.paragraph1}",
    "lightning:colorGroup": {
      "backgroundColor": "{!$brand.colorScheme.root}",
      "textColor": "{!$brand.colorScheme.contrast}",
      "linkColor": "{!$brand.colorScheme.primaryAccent}",
      "borderColor": "{!$brand.colorScheme.neutral}"
    },
    "lightning:borderRadius": "{!$brand.borderRadius.square}",
    "lightning:borderWidth": "{!$brand.borderWeight.none}",
    "imageFitConfig": {
      "width": {
        "value": 100,
        "unit": "%"
      }
    }
  }
}
```

## List

A rich text component that organizes content in a list format. The list can be ordered or unordered.

**Fully Qualified Name (FQN):** `lightning__list`

### Properties

The `lightning__list` contains these properties.

| Property                 | Type               | Description                                                                                                              |
| :----------------------- | :----------------- | :----------------------------------------------------------------------------------------------------------------------- |
| `content`                | `blockType`        | Text body of the list                                                                                                    |
| `lightning:borderRadius` | `borderRadiusType` | Shape and radius of the component border                                                                                 |
| `lightning:borderWidth`  | `borderWidthType`  | Width of the component border                                                                                            |
| `lightning:colorGroup`   | `colorGroupType`   | Component color scheme. If a brand is selected for the marketing content, this color scheme is inherited from the brand. |
| `lightning:customCss`    | `cssRulesType`     | An array of CSS rules. Each CSS rule consists of a selector and a declaration block.                                     |
| `lightning:margin`       | `spacingType`      | Component margin                                                                                                         |
| `lightning:padding`      | `spacingType`      | Component padding                                                                                                        |
| `lightning:typography`   | `typographyType`   | Font of the text in the component                                                                                        |

### Example

This example shows the JSON structure for a `lightning__list` component.

```json
{
  "id": "41518ca1-688a-4b32-bda9-f871fe539239",
  "type": "block",
  "definition": "lightning/list",
  "attributes": {
    "lightning:typography": "{!$brand.typography.paragraph.paragraph1}",
    "lightning:colorGroup": {
      "backgroundColor": "{!$brand.colorScheme.root}",
      "textColor": "{!$brand.colorScheme.contrast}",
      "linkColor": "{!$brand.colorScheme.primaryAccent}",
      "borderColor": "{!$brand.colorScheme.neutral}"
    },
    "lightning:padding": "{!$brand.spacing.none}",
    "lightning:margin": "{!$brand.spacing.none}",
    "lightning:borderRadius": "{!$brand.borderRadius.square}",
    "lightning:borderWidth": "{!$brand.borderWeight.none}",
    "content": {
      "id": "d77b6e2a-bcc8-4cc3-a999-e5a6b10729e6",
      "type": "block",
      "definition": "lightning/listElement",
      "attributes": {
        "listStyle": "unordered"
      },
      "children": [
        {
          "id": "2e262932-db26-44e1-9440-d5461569ecf6",
          "type": "block",
          "definition": "lightning/paragraph",
          "attributes": {
            "text": "Your list starts here...."
          }
        }
      ]
    }
  }
}
```

###

## Paragraph

A rich text component for content in a paragraph format.

**Fully Qualified Name (FQN):** `lightning__paragraph`

### Properties

The `lightning__paragraph` contains these properties.

| Property                 | Type               | Description                                                                                                              |
| :----------------------- | :----------------- | :----------------------------------------------------------------------------------------------------------------------- |
| `align`                  | `textType`         | Text alignment. Possible values include left, center, right, or justify.                                                 |
| `lightning:borderRadius` | `borderRadiusType` | Shape and radius of the component border                                                                                 |
| `lightning:borderWidth`  | `borderWidthType`  | Width of the component border                                                                                            |
| `lightning:colorGroup`   | `colorGroupType`   | Component color scheme. If a brand is selected for the marketing content, this color scheme is inherited from the brand. |
| `lightning:customCss`    | `cssRulesType`     | CSS Rules is an array of CSS rules, each CSS rule consists of a selector and a declaration block                         |
| `lightning:margin`       | `spacingType`      | Component margin                                                                                                         |
| `lightning:padding`      | `spacingType`      | Component padding                                                                                                        |
| `lightning:typography`   | `typographyType`   | Font of the text in the component                                                                                        |
| `text`                   | `richTextType`     | The text in the paragraph. Body text can contain inline HTML tags.                                                       |

### Example

This example shows the JSON structure for a `lightning__paragraph` component.

```json
{
  "id": "3307d98f-1813-45d0-ab3e-9550860be0c7",
  "type": "block",
  "definition": "lightning/paragraph",
  "attributes": {
    "lightning:typography": "{!$brand.typography.paragraph.paragraph1}",
    "lightning:colorGroup": {
      "backgroundColor": "{!$brand.colorScheme.root}",
      "textColor": "{!$brand.colorScheme.contrast}",
      "linkColor": "{!$brand.colorScheme.primaryAccent}",
      "borderColor": "{!$brand.colorScheme.neutral}"
    },
    "lightning:padding": "{!$brand.spacing.none}",
    "lightning:margin": "{!$brand.spacing.none}",
    "lightning:borderRadius": "{!$brand.borderRadius.square}",
    "lightning:borderWidth": "{!$brand.borderWeight.none}",
    "align": "left",
    "text": "Paragraph Example"
  }
}
```

###

## Section

A top-level layout component that adds structure to marketing content. Section components contain one or more columns and components. A section can’t contain another section.

**Fully Qualified Name (FQN):** `lightning__section`

### Properties

The `lightning__section` contains these properties.

| Property                    | Type                  | Description                                                                                                                                                                   |
| :-------------------------- | :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lightning:backgroundImage` | `backgroundImageType` | Background image from Salesforce CMS                                                                                                                                          |
| `lightning:borderRadius`    | `borderRadiusType`    | Shape and radius of the component border                                                                                                                                      |
| `lightning:borderWidth`     | `borderWidthType`     | Width of the component border                                                                                                                                                 |
| `lightning:colorScheme`     | `colorSchemeType`     | Section color scheme. If a brand is selected for the marketing content, this color scheme is inherited from the brand. This scheme applies to all columns within the section. |
| `lightning:customCss`       | `cssRulesType`        | An array of CSS rules. Each CSS rule consists of a selector and a declaration block.                                                                                          |
| `lightning:margin`          | `spacingType`         | Component margin                                                                                                                                                              |
| `lightning:padding`         | `spacingType`         | Component padding                                                                                                                                                             |
| `stackOnMobile`             | `booleanType`         | When true, if the content is viewed on a mobile device, columns within this section are vertically stacked                                                                    |

### Example

This example shows the JSON structure for a `lightning__section` component.

```json
{
  "id": "64ef5a50-1ce5-4fd4-a68c-74d70eb6a83b",
  "type": "block",
  "definition": "lightning/section",
  "attributes": {
    "stackOnMobile": true,
    "lightning:colorScheme": "{!$brand.colorScheme}",
    "lightning:margin": "{!$brand.spacing.none}",
    "lightning:padding": "{!$brand.spacing.xSmall}",
    "lightning:borderRadius": "{!$brand.borderRadius.square}",
    "lightning:borderWidth": "{!$brand.borderWeight.none}"
  },
  "children": []
}
```
