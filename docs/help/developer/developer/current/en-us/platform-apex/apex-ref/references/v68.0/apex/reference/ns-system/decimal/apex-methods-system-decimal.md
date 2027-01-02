---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 467ff9fe66d6620749e7b8bc2cce3a22038f0dd8084ad41c9e71ff000cb14bef
title: Decimal Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/decimal/apex-methods-system-decimal.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-decimal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdb76e2912bb24e4aada5da2bca0ca67ba9ffe6152dd7a27754c6c25efc22b22
products:
  - Salesforce Platform
---

# Decimal Class

Contains methods for the Decimal primitive data type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

**note:** Two Decimal objects that are numerically equivalent but differ in scale (such as 1.1 and 1.10) generally do not have the same hashcode. Use caution when such Decimal objects are used in Sets or as Map keys.

For more information on Decimal, see [Decimal Data Type](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html).

-   **[Rounding Mode](#rounding-mode)**  


    Rounding mode specifies the rounding behavior for numerical operations capable of discarding precision.

-   **[Decimal Methods](#decimal-methods)**  


## Rounding Mode

Rounding mode specifies the rounding behavior for numerical operations capable of discarding precision.

Each rounding mode indicates how the least significant returned digit of a rounded result is to be calculated. The following are the valid values for _roundingMode_.

|Name|Description|
|----|-----------|
|`CEILING`|Rounds towards positive infinity. That is, if the result is positive, this mode behaves the same as the `UP` rounding mode; if the result is negative, it behaves the same as the `DOWN` rounding mode. Note that this rounding mode never decreases the calculated value. For example:<ul><li>Input number 5.5: `CEILING` round mode result: 6</li><li>Input number 1.1: `CEILING` round mode result: 2</li><li>Input number -1.1: `CEILING` round mode result: -1</li><li>Input number -2.7: `CEILING` round mode result: -2</li></ul><br/>For an example, see [CEILING Rounding Mode Example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-decimal.md#ceiling-rounding-mode-example).|
|`DOWN`|Rounds towards zero. This rounding mode always discards any fractions (decimal points) prior to executing. Note that this rounding mode never increases the magnitude of the calculated value. For example:<ul><li>Input number 5.5: `DOWN` round mode result: 5</li><li>Input number 1.1: `DOWN` round mode result: 1</li><li>Input number -1.1: `DOWN` round mode result: -1</li><li>Input number -2.7: `DOWN` round mode result: -2</li></ul><br/>For an example, see [DOWN Rounding Mode Example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-decimal.md#down-rounding-mode-example).|
|`FLOOR`|Rounds towards negative infinity. That is, if the result is positive, this mode behaves the same as the`DOWN` rounding mode; if negative, this mode behaves the same as the `UP` rounding mode. Note that this rounding mode never increases the calculated value. For example:<ul><li>Input number 5.5: `FLOOR` round mode result: 5</li><li>Input number 1.1: `FLOOR` round mode result: 1</li><li>Input number -1.1: `FLOOR` round mode result: -2</li><li>Input number -2.7: `FLOOR` round mode result: -3</li></ul><br/>For an example, see [FLOOR Rounding Mode Example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-decimal.md#floor-rounding-mode-example).|
|`HALF_DOWN`|Rounds towards the “nearest neighbor” unless both neighbors are equidistant, in which case this mode rounds down. This rounding mode behaves the same as the `UP` rounding mode if the discarded fraction (decimal point) is > 0.5; otherwise, it behaves the same as `DOWN` rounding mode. For example:<ul><li>Input number 5.5: `HALF_DOWN` round mode result: 5</li><li>Input number 1.1: `HALF_DOWN` round mode result: 1</li><li>Input number -1.1: `HALF_DOWN` round mode result: -1</li><li>Input number -2.7: `HALF_DOWN` round mode result: -3</li></ul><br/>For an example, see [HALF_DOWN Rounding Mode Example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-decimal.md#half_down-rounding-mode-example).|
|`HALF_EVEN`|Rounds towards the “nearest neighbor” unless both neighbors are equidistant, in which case, this mode rounds towards the even neighbor. This rounding mode behaves the same as the `HALF_UP` rounding mode if the digit to the left of the discarded fraction (decimal point) is odd. It behaves the same as the `HALF_DOWN` rounding method if it is even. For example: <ul><li>Input number 5.5: `HALF_EVEN` round mode result: 6</li><li>Input number 1.1: `HALF_EVEN` round mode result: 1</li><li>Input number -1.1: `HALF_EVEN` round mode result: -1</li><li>Input number -2.7: `HALF_EVEN` round mode result: -3</li></ul><br/>For an example, see [HALF_EVEN Rounding Mode Example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-decimal.md#half_even-rounding-mode-example).<br/>Note that this rounding mode statistically minimizes cumulative error when applied repeatedly over a sequence of calculations.|
|`HALF_UP`|Rounds towards the “nearest neighbor” unless both neighbors are equidistant, in which case, this mode rounds up. This rounding method behaves the same as the `UP` rounding method if the discarded fraction (decimal point) is >= 0.5; otherwise, this rounding method behaves the same as the `DOWN` rounding method. For example:<ul><li>Input number 5.5: `HALF_UP` round mode result: 6</li><li>Input number 1.1: `HALF_UP` round mode result: 1</li><li>Input number -1.1: `HALF_UP` round mode result: -1</li><li>Input number -2.7: `HALF_UP` round mode result: -3</li></ul><br/>For an example, see [HALF_UP Rounding Mode Example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-decimal.md#half_up-rounding-mode-example).|
|`UNNECESSARY`|Asserts that the requested operation has an exact result, which means that no rounding is necessary. If this rounding mode is specified on an operation that yields an inexact result, a MathException is thrown. For example: <ul><li>Input number 5.5: `UNNECESSARY` round mode result: MathException</li><li>Input number 1.1: `UNNECESSARY` round mode result: MathException</li><li>Input number 1.0: `UNNECESSARY` round mode result: 1</li><li>Input number -1.0: `UNNECESSARY` round mode result: -1</li><li>Input number -2.2: `UNNECESSARY` round mode result: MathException</li></ul><br/>For an example, see [UNNECESSARY Rounding Mode Example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-decimal.md#unnecessary-rounding-mode-example).|
|`UP`|Rounds away from zero. This rounding mode always truncates any fractions (decimal points) prior to executing. Note that this rounding mode never decreases the magnitude of the calculated value. For example:<ul><li>Input number 5.5: `UP` round mode result: 6</li><li>Input number 1.1: `UP` round mode result: 2</li><li>Input number -1.1: `UP` round mode result: -2</li><li>Input number -2.7: `UP` round mode result: -3</li></ul><br/>For an example, see [UP Rounding Mode Example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-decimal.md#up-rounding-mode-example).|

### CEILING Rounding Mode Example


```apex
Decimal[] example = new Decimal[]{5.5, 1.1, -1.1, -2.7};
Long[] expected = new Long[]{6, 2, -1, -2};
for(integer x = 0; x < example.size(); x++){
    Assert.areEqual(expected[x],
        example[x].round(System.RoundingMode.CEILING));
}

```

### DOWN Rounding Mode Example


```apex
Decimal[] example = new Decimal[]{5.5, 1.1, -1.1, -2.7};
Long[] expected = new Long[]{5, 1, -1, -2};
for(integer x = 0; x < example.size(); x++){
    Assert.areEqual(expected[x],
        example[x].round(System.RoundingMode.DOWN));
}
```

### FLOOR Rounding Mode Example


```apex
Decimal[] example = new Decimal[]{5.5, 1.1, -1.1, -2.7};
Long[] expected = new Long[]{5, 1, -2, -3};
for(integer x = 0; x < example.size(); x++){
    Assert.areEqual(expected[x],
        example[x].round(System.RoundingMode.FLOOR));
}
```

### HALF_DOWN Rounding Mode Example


```apex
Decimal[] example = new Decimal[]{5.5, 1.1, -1.1, -2.7};
Long[] expected = new Long[]{5, 1, -1, -3};
for(integer x = 0; x < example.size(); x++){
    Assert.areEqual(expected[x],
        example[x].round(System.RoundingMode.HALF_DOWN));
}
```

### HALF_EVEN Rounding Mode Example


```apex
Decimal[] example = new Decimal[]{5.5, 1.1, -1.1, -2.7};
Long[] expected = new Long[]{6, 1, -1, -3};
for(integer x = 0; x < example.size(); x++){
    Assert.areEqual(expected[x],
        example[x].round(System.RoundingMode.HALF_EVEN));
}

```

### HALF_UP Rounding Mode Example


```apex
Decimal[] example = new Decimal[]{5.5, 1.1, -1.1, -2.7};
Long[] expected = new Long[]{6, 1, -1, -3};
for(integer x = 0; x < example.size(); x++){
    Assert.areEqual(expected[x],
        example[x].round(System.RoundingMode.HALF_UP));
}

```

### UNNECESSARY Rounding Mode Example


```apex
Decimal example1 = 5.5;
Decimal example2 = 1.0;
Assert.areEqual(1,
    example2.round(System.RoundingMode.UNNECESSARY));
try{
    example1.round(System.RoundingMode.UNNECESSARY);
} catch(Exception E) {
    Assert.areEqual('System.MathException', E.getTypeName());
}
```

### UP Rounding Mode Example


```apex
Decimal[] example = new Decimal[]{5.5, 1.1, -1.1, -2.7};
Long[] expected = new Long[]{6, 2, -2, -3};
for(integer x = 0; x < example.size(); x++){
    Assert.areEqual(expected[x],
        example[x].round(System.RoundingMode.UP));
}
```

## Decimal Methods

The following are methods for `Decimal`.

-   **[abs()](#abs)**  


    Returns the absolute value of the Decimal.

-   **[divide(divisor, scale)](#dividedivisor-scale)**  


    Divides this Decimal by the specified divisor, and sets the scale, that is, the number of decimal places, of the result using the specified scale.

-   **[divide(divisor, scale, roundingMode)](#dividedivisor-scale-roundingmode)**  


    Divides this Decimal by the specified divisor, sets the scale, that is, the number of decimal places, of the result using the specified scale, and if necessary, rounds the value using the rounding mode.

-   **[doubleValue()](#doublevalue)**  


    Returns the Double value of this Decimal.

-   **[format()](#format)**  


    Returns the String value of this Decimal using the locale of the context user.

-   **[intValue()](#intvalue)**  


    Returns the Integer value of this Decimal.

-   **[longValue()](#longvalue)**  


    Returns the Long value of this Decimal.

-   **[pow(exponent)](#powexponent)**  


    Returns the value of this decimal raised to the power of the specified exponent.

-   **[precision()](#precision)**  


    Returns the total number of digits for the Decimal.

-   **[round()](#round)**  


    Returns the rounded approximation of this Decimal. The number is rounded to zero decimal places using half-even rounding mode, that is, it rounds towards the “nearest neighbor” unless both neighbors are equidistant, in which case, this mode rounds towards the even neighbor.

-   **[round(roundingMode)](#roundroundingmode)**  


    Returns the rounded approximation of this Decimal. The number is rounded to zero decimal places using the rounding mode specified by the rounding mode.

-   **[scale()](#scale)**  


    Returns the scale of the Decimal, that is, the number of decimal places.

-   **[setScale(scale)](#setscalescale)**  


    Returns the Decimal scaled to the specified number of decimal places, using half-even rounding, if necessary. Half-even rounding mode rounds toward the “nearest neighbor.” If both neighbors are equidistant, the number is rounded toward the even neighbor.

-   **[setScale(scale, roundingMode)](#setscalescale-roundingmode)**  


    Returns the Decimal scaled to the specified number of decimal places, using the specified rounding mode, if necessary.

-   **[stripTrailingZeros()](#striptrailingzeros)**  


    Returns the Decimal with any trailing zeros removed.

-   **[toPlainString()](#toplainstring)**  


    Returns the String value of this Decimal, without using scientific notation.

-   **[valueOf(doubleToDecimal)](#valueofdoubletodecimal)**  


    Returns a Decimal that contains the value of the specified Double.

-   **[valueOf(longToDecimal)](#valueoflongtodecimal)**  


    Returns a Decimal that contains the value of the specified Long.

-   **[valueOf(stringToDecimal)](#valueofstringtodecimal)**  


    Returns a Decimal that contains the value of the specified String. As in Java, the string is interpreted as representing a signed Decimal.


### abs()

Returns the absolute value of the Decimal.

#### Signature

`public Decimal abs()`



#### Return Value

Type: [Decimal](#decimal-class)

#### Example


```apex
Decimal myDecimal = -6.02214129;
Assert.areEqual(6.02214129, myDecimal.abs());
```

### divide(divisor, scale)

Divides this Decimal by the specified divisor, and sets the scale, that is, the number of decimal places, of the result using the specified scale.

#### Signature

`public Decimal divide(Decimal divisor, Integer scale)`



#### Parameters

-   **_divisor_**: Type: [Decimal](#decimal-class)
-   **_scale_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: [Decimal](#decimal-class)

#### Example


```apex
Decimal decimalNumber = 19;
Decimal result = decimalNumber.divide(100, 3);
Assert.areEqual(0.190, result);
```

### divide(divisor, scale, roundingMode)

Divides this Decimal by the specified divisor, sets the scale, that is, the number of decimal places, of the result using the specified scale, and if necessary, rounds the value using the rounding mode.

#### Signature

`public Decimal divide(Decimal divisor, Integer scale, System.RoundingMode roundingMode)`



#### Parameters

-   **_divisor_**: Type: [Decimal](#decimal-class)
-   **_scale_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)
-   **_roundingMode_**: Type: [System.RoundingMode](#rounding-mode)

#### Return Value

Type: [Decimal](#decimal-class)

#### Example


```apex
Decimal myDecimal = 12.4567;
Decimal divDec = myDecimal.divide(7, 2, System.RoundingMode.UP);
Assert.areEqual(1.78, divDec);
```

### doubleValue()

Returns the Double value of this Decimal.

#### Signature

`public Double doubleValue()`



#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

#### Example


```apex
Decimal myDecimal = 6.62606957;
Double value = myDecimal.doubleValue();
Assert.areEqual(6.62606957, value);
```

### format()

Returns the String value of this Decimal using the locale of the context user.

#### Signature

`public String format()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

Scientific notation will be used if an exponent is needed.

#### Example


```apex
// U.S. locale
Decimal myDecimal = 12345.6789;
Assert.areEqual('12,345.679', myDecimal.format());
```

### intValue()

Returns the Integer value of this Decimal.

#### Signature

`public Integer intValue()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Decimal myDecimal = 1.602176565;
Assert.areEqual(1, myDecimal.intValue());
```

### longValue()

Returns the Long value of this Decimal.

#### Signature

`public Long longValue()`



#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

#### Example


```apex
Decimal myDecimal = 376.730313461;
Assert.areEqual(376, myDecimal.longValue());
```

### pow(exponent)

Returns the value of this decimal raised to the power of the specified exponent.

#### Signature

`public Decimal pow(Integer exponent)`



#### Parameters

-   **_exponent_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class) The value of _exponent_ must be between 0 and 32,767.

#### Return Value

Type: [Decimal](#decimal-class)

#### Usage

If you use `MyDecimal.pow(0)`, 1 is returned.

The `Math.pow` method does accept negative values.

#### Example


```apex
Decimal myDecimal = 4.12;
Decimal powDec = myDecimal.pow(2);
Assert.areEqual(16.9744, powDec);
```

### precision()

Returns the total number of digits for the Decimal.

#### Signature

`public Integer precision()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example

For example, if the Decimal value was 123.45, `precision` returns 5. If the Decimal value is 123.123, `precision` returns 6.


```apex
Decimal D1 = 123.45;
Integer precision1 = D1.precision();
Assert.areEqual(5, precision1);
Decimal D2 = 123.123;
Integer precision2 = D2.precision();
Assert.areEqual(6, precision2);
```

### round()

Returns the rounded approximation of this Decimal. The number is rounded to zero decimal places using half-even rounding mode, that is, it rounds towards the “nearest neighbor” unless both neighbors are equidistant, in which case, this mode rounds towards the even neighbor.

#### Signature

`public Long round()`



#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

#### Usage

Note that this rounding mode statistically minimizes cumulative error when applied repeatedly over a sequence of calculations.

#### Example


```apex
Decimal D = 4.5;
Long L = D.round();
Assert.areEqual(4, L);

Decimal D1 = 5.5;
Long L1 = D1.round();
Assert.areEqual(6, L1);

Decimal D2 = 5.2;
Long L2 = D2.round();
Assert.areEqual(5, L2);

Decimal D3 = -5.7;
Long L3 = D3.round();
Assert.areEqual(-6, L3);
```

### round(roundingMode)

Returns the rounded approximation of this Decimal. The number is rounded to zero decimal places using the rounding mode specified by the rounding mode.

#### Signature

`public Long round(System.RoundingMode roundingMode)`



#### Parameters

-   **_roundingMode_**: Type: [System.RoundingMode](#rounding-mode)

#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

### scale()

Returns the scale of the Decimal, that is, the number of decimal places.

#### Signature

`public Integer scale()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Decimal myDecimal = 9.27400968;
Assert.areEqual(8, myDecimal.scale());
```

### setScale(scale)

Returns the Decimal scaled to the specified number of decimal places, using half-even rounding, if necessary. Half-even rounding mode rounds toward the “nearest neighbor.” If both neighbors are equidistant, the number is rounded toward the even neighbor.

#### Signature

`public Decimal setScale(Integer scale)`



#### Parameters

-   **_scale_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class) The value of _scale_ must be between –33 and 33. If the value of _scale_ is negative, your unscaled value is multiplied by 10 to the power of the negation of _scale_. For example, after this operation, the value of _d_ is `4*10^3`.

    
    ```apex
    Decimal d = 4000;
    d = d.setScale(-3);
    ```


#### Return Value

Type: [Decimal](#decimal-class)

#### Usage

If you do not explicitly set the scale for a Decimal, the item from which the Decimal is created determines the scale.

-   If the Decimal is created as part of a query, the scale is based on the scale of the field returned from the query.
-   If the Decimal is created from a String, the scale is the number of characters after the decimal point of the String.
-   If the Decimal is created from a non-decimal number, the number is first converted to a String. The scale is then set using the number of characters after the decimal point.

#### Example


```apex
Decimal myDecimal = 8.987551787;
Decimal setScaled = myDecimal.setscale(3);
Assert.areEqual(8.988, setScaled);
```

### setScale(scale, roundingMode)

Returns the Decimal scaled to the specified number of decimal places, using the specified rounding mode, if necessary.

#### Signature

`public Decimal setScale(Integer scale, System.RoundingMode roundingMode)`



#### Parameters

-   **_scale_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)
-   **_roundingMode_**: Type: [System.RoundingMode](#rounding-mode)

#### Return Value

Type: [Decimal](#decimal-class)

#### Usage

If you do not explicitly set the scale for a Decimal, the item from which the Decimal is created determines the scale.

-   If the Decimal is created as part of a query, the scale is based on the scale of the field returned from the query.
-   If the Decimal is created from a String, the scale is the number of characters after the decimal point of the String.
-   If the Decimal is created from a non-decimal number, the number is first converted to a String. The scale is then set using the number of characters after the decimal point.

### stripTrailingZeros()

Returns the Decimal with any trailing zeros removed.

#### Signature

`public Decimal stripTrailingZeros()`



#### Return Value

Type: [Decimal](#decimal-class)

#### Example


```apex
Decimal myDecimal = 1.10000;
Decimal stripped = myDecimal.stripTrailingZeros();
Assert.areEqual(1.1, stripped);
```

### toPlainString()

Returns the String value of this Decimal, without using scientific notation.

#### Signature

`public String toPlainString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
Decimal myDecimal = 12345.6789;
Assert.areEqual('12345.6789', myDecimal.toPlainString());
```

### valueOf(doubleToDecimal)

Returns a Decimal that contains the value of the specified Double.

#### Signature

`public static Decimal valueOf(Double doubleToDecimal)`



#### Parameters

-   **_doubleToDecimal_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

#### Return Value

Type: [Decimal](#decimal-class)

#### Example


```apex
Double myDouble = 2.718281828459045;
Decimal myDecimal = Decimal.valueOf(myDouble);
Assert.areEqual(2.718281828459045, myDecimal);
```

### valueOf(longToDecimal)

Returns a Decimal that contains the value of the specified Long.

#### Signature

`public static Decimal valueOf(Long longToDecimal)`



#### Parameters

-   **_longToDecimal_**: Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

#### Return Value

Type: [Decimal](#decimal-class)

#### Example


```apex
Long myLong = 299792458;
Decimal myDecimal = Decimal.valueOf(myLong);
Assert.areEqual(299792458, myDecimal);
```

### valueOf(stringToDecimal)

Returns a Decimal that contains the value of the specified String. As in Java, the string is interpreted as representing a signed Decimal.

#### Signature

`public static Decimal valueOf(String stringToDecimal)`



#### Parameters

-   **_stringToDecimal_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Decimal](#decimal-class)

#### Example


```apex
String temp = '12.4567';
Decimal myDecimal = Decimal.valueOf(temp);
```

