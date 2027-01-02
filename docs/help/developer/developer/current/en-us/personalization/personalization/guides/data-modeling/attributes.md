---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 497dc74aca1b4c3f7aa77bd06b4dc6952fbf4b73fd56ec3a9d2311c7b9b13e51
title: Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/data-modeling/attributes.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 139f0f3457b9426a3c46d56dd55f90c547e1dc13213106c3a0b5adbaafc94735
products:
  - Salesforce Personalization
---
# Attributes

Attributes are custom-configured, type-safe fields that can store additional custom data at various levels in the platform. You can configure attributes for users, accounts, catalog objects, and profile objects.

## Supported Value Types

The following table details the value types supported by Attributes.

| Value Type | Description                                                                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| String     | Text information                                                                                                                                  |
| Integer    | Whole numbers                                                                                                                                     |
| Decimal    | Floating point numbers                                                                                                                            |
| Date       | Date and time, specifically the JavaScript [`Date`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) object |
| Boolean    | `true` or `false`                                                                                                                                 |
| null       | Attribute present but without an object value                                                                                                     |

## Details

Attribute collections are keyed off the attribute name/id, as depicted in the following example.

```typescript
attributes: { [attributeName: string]: Attribute };
```

Each `Attribute` contains a `value` and optional `metadata` about the value.

```typescript
interface Attribute {
  readonly value: AttributeValue;
  readonly metadata?: Readonly<ValueMetadata>;
}
```

A value can be of type `string`, `number`, `boolean`, `null`, `Date`, or a (potentially nested) collection containing them.

```typescript
type AttributeValue = string | number | boolean | Date | null | AttributeValueArray;

interface AttributeValueArray extends ReadonlyArray<AttributeValue> {}
```

The optional `metadata` can contain detailed information about the value, as depicted in the following example.

```typescript
/**
 * Source: https://github.com/usnistgov/NISTIR-8112/
 *
 * Glossary:
 *
 * Attribute Provider (AP) Manages and provides assertions of identity attributes to other relying and federated
 * parties.
 *
 * Relying Party (RP) An entity that relies upon a subject’s authenticator(s) and credentials or an IDP's assertion of a
 * subject’s identity, typically to process a transaction or to grant access to information or a system. In this case,
 * the RP is the Personalization app.
 */
interface ValueMetadata {
  /**
   * The name of the entity that issues or creates the initial attribute value.
   *
   * The Origin element conveys the name of the entity that established the initial attribute value. This may or
   * may not be an authoritative entity, or the provider; if, for example, the AP generates the attribute value
   * through a derivation process, then the AP would be the origin. The key distinction between the origin and the
   * provider is the act of initially generating, capturing, or provisioning the attribute's value, rather than
   * just asserting the attribute's value to an RP.
   *
   * e.g. CRM, PointOfSaleSystem, FulfillmentSystem, or LoyaltySystem
   */
  origin?: string;
  /**
   * The name of the entity that is providing the attribute.
   *
   * This specifies the name of the entity that supplies the attribute value to the RP. This does not have to be
   * the AP itself. This element enables RPs to understand and evaluate the source of the individual attribute
   * values that may be included in a bundle of attributes. For example, if a full service credential provider
   * generates an assertion with several identity attributes provided by multiple APs, the {@code provider}
   * element enables the RP to understand, at a granular level, where each has come from and determine whether or
   * not that value can be used for access to specific resources. In instances where a single attribute is
   * asserted directly to the RP, this element may be omitted since the assertion itself will carry the provider
   * information as well as a certificate or digital signature.
   *
   * e.g. CsvUserEtlJob:user-20190528.csv.gz
   */
  provider?: string;
  /**
   * the ID of the Personalization gear that updated the attribute, or null if it was not updated by a gear
   */
  gearId?: string;
  /**
   * The date and time when the attribute value was last updated
   */
  lastUpdated?: Date;
  /**
   * The date and time when the attribute value was last verified as being true and belonging to the specified
   * individual
   */
  lastVerified?: Date;
  /**
   * Metadata relevant or pertaining to the security classification of a given attribute's value
   */
  classification?: Classification;
}

type Classification = "Sensitive" | "PersonallyIdentifiable" | "NonSensitive";
```

**important:** The `publishedDate` attribute must be exclusively used for articles and blogs. For other use cases, create a new custom attribute.

## Immutability

Attribute TypeScript declarations can almost always contain a `read-only` modifier. Attribute collections are mutable, which means you can add, replace, and remove attributes. However, each attribute is immutable after it is created, ensuring that an attribute value and its optional associated metadata remain in sync. This immutability also means that you must define a value and its optional associated metadata together. Currently, you cannot replace or remove an entire collection of attributes. Instead, you can mutate the existing collection.

## Example Usages

### Creating Attributes

```typescript
function mutatingUserAttributes(user: User): void {
  // Removing
  delete user.attributes.nameToDelete;
  delete user.attributes["bracketStyle"];

  // Adding
  user.attributes.someString = { value: "hi" };
  user.attributes["someInt"] = {
    value: 123,
    metadata: { lastUpdated: new Date(), classification: "NonSensitive" },
  };
  user.attributes.someDecimal = { value: 123.45 };
  user.attributes["someDate"] = { value: new Date(322376400000) };
  user.attributes.someBool = { value: false };
  user.attributes.someArray = { value: ["one", 2, null, new Date()] };

  // Building up complex array to add
  val = [];
  val.push("Abigail");
  val.push({ cell: "555-1234" });
  val.push([2, 4, 6]);
  val.push({ a: ["b"], c: { d: ["e", ["f"]] } });
  val.push([{ one: 2, three: { four: [5, [6, 7]] } }, [8, { nine: 10 }]]);
  meta = {};
  meta.origin = "someOrigin";
  meta.lastUpdated = new Date();
  user.attributes.complexArray = { value: val, metadata: meta };
}
```

### Reading Attributes

```typescript
// Not fully safe examples:
function readingUserAttributeValuesUnsafely(user: User): void {
  // Assuming attribute present and correct value type, simply casting:
  let str: string = user.attributes.someString.value as string;

  // Checking attribute present, then assuming correct value type and casting.
  // Using undefined to represent not-present:
  let num: number | undefined = !user.attributes.someNum
    ? undefined
    : (user.attributes.someNum.value as number);
}

// Fully safe examples:
function readingUserAttributeValuesSafely(user: User): void {
  // Handling all cases:
  if (!user.attributes.someString) {
    // Attribute not present
  } else if (user.attributes.someString.value === null) {
    // Attribute value null
  } else if (typeof user.attributes.someString.value !== "string") {
    // Attribute value not a string
  } else {
    const str: string = user.attributes.someString.value as string;
  }

  // Checking attribute present and value type.
  // Using undefined to represent not-present or undesired-type:
  let bool: boolean | undefined =
    user.attributes.someBool && typeof user.attributes.someBool.value === "boolean"
      ? (user.attributes.someBool.value as boolean)
      : undefined;

  // Similar but as an if statement:
  if (user.attributes.someBool && typeof user.attributes.someBool.value === "boolean") {
    const bool: boolean = user.attributes.someBool.value as boolean;
  }

  // Similar but using guard functions:

  if (user.attributes.someBool && isBoolean(user.attributes.someBool.value)) {
    const bool: boolean = user.attributes.someBool.value;
  }

  if (user.attributes.someDate && isDate(user.attributes.someDate.value)) {
    const date: Date = user.attributes.someDate.value;
  }

  if (user.attributes.complexArray && isArray(user.attributes.complexArray.value)) {
    const arr: AttributeValueArray = user.attributes.complexArray.value;
    if (arr.length > 0 && isNumber(arr[0])) {
      const num: number = arr[0] as number;
    }
  }
}

// Guard functions:

// Currently the platform may provide a Date-like proxy, with getTime() etc. So avoid `instanceof`.
function isDate(value: AttributeValue): value is Date {
  return typeof value === "object" && typeof (value as Date).getTime === "function";
}

function isArray(value: AttributeValue): value is AttributeValueArray {
  return Array.isArray(value);
}

function isBoolean(value: AttributeValue): value is boolean {
  return typeof value === "boolean";
}

function isString(value: AttributeValue): value is string {
  return typeof value === "string";
}

function isNumber(value: AttributeValue): value is number {
  return typeof value === "number";
}

function isNull(value: AttributeValue): value is null {
  return value === null;
}
```
