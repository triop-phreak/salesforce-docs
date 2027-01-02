---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1998bd0b3c45e65e813a28ffc0a91d4a212c3fcccdb3e794cdf935e4c0c25df2
title: Math Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/math/apex-methods-system-math.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-math.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e6c484af5fdfba9b3329121facc49749cb6e854d7dd351829a58a21ef988110
products:
  - Salesforce Platform
---

# Math Class

Contains methods for mathematical operations.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Math Fields

The following are fields for `Math`.

-   **[E](#e)**  


    Returns the mathematical constant *e*, which is the base of natural logarithms.

-   **[PI](#pi)**  


    Returns the mathematical constant *pi*, which is the ratio of the circumference of a circle to its diameter.


### E

Returns the mathematical constant *e*, which is the base of natural logarithms.

#### Signature

`public static final Double E`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### PI

Returns the mathematical constant *pi*, which is the ratio of the circumference of a circle to its diameter.

#### Signature

`public static final Double PI`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

## Math Methods

The following are methods for `Math`. All methods are static.

-   **[abs(decimalValue)](#absdecimalvalue)**  


    Returns the absolute value of the specified Decimal.

-   **[abs(doubleValue)](#absdoublevalue)**  


    Returns the absolute value of the specified Double.

-   **[abs(integerValue)](#absintegervalue)**  


    Returns the absolute value of the specified Integer.

-   **[abs(longValue)](#abslongvalue)**  


    Returns the absolute value of the specified Long.

-   **[acos(decimalAngle)](#acosdecimalangle)**  


    Returns the arc cosine of an angle, in the range of 0.0 through *pi*.

-   **[acos(doubleAngle)](#acosdoubleangle)**  


    Returns the arc cosine of an angle, in the range of 0.0 through *pi*.

-   **[asin(decimalAngle)](#asindecimalangle)**  


    Returns the arc sine of an angle, in the range of -*pi*/2 through *pi*/2.

-   **[asin(doubleAngle)](#asindoubleangle)**  


    Returns the arc sine of an angle, in the range of -*pi*/2 through *pi*/2.

-   **[atan(decimalAngle)](#atandecimalangle)**  


    Returns the arc tangent of an angle, in the range of -*pi*/2 through *pi*/2.

-   **[atan(doubleAngle)](#atandoubleangle)**  


    Returns the arc tangent of an angle, in the range of -*pi*/2 through *pi*/2.

-   **[atan2(xCoordinate, yCoordinate)](#atan2xcoordinate-ycoordinate)**  


    Converts rectangular coordinates (_xCoordinate_ and _yCoordinate_) to polar (_r_ and _theta_). This method computes the phase _theta_ by computing an arc tangent of _xCoordinate_/_yCoordinate_ in the range of -*pi* to *pi*.

-   **[atan2(xCoordinate, yCoordinate)](#atan2xcoordinate-ycoordinate)**  


    Converts rectangular coordinates (_xCoordinate_ and _yCoordinate_) to polar (_r_ and _theta_). This method computes the phase _theta_ by computing an arc tangent of _xCoordinate_/_yCoordinate_ in the range of -*pi* to *pi*.

-   **[cbrt(decimalValue)](#cbrtdecimalvalue)**  


    Returns the cube root of the specified Decimal. The cube root of a negative value is the negative of the cube root of that value's magnitude.

-   **[cbrt(doubleValue)](#cbrtdoublevalue)**  


    Returns the cube root of the specified Double. The cube root of a negative value is the negative of the cube root of that value's magnitude.

-   **[ceil(decimalValue)](#ceildecimalvalue)**  


    Returns the smallest (closest to negative infinity) Decimal that is not less than the argument and is equal to a mathematical integer.

-   **[ceil(doubleValue)](#ceildoublevalue)**  


    Returns the smallest (closest to negative infinity) Double that is not less than the argument and is equal to a mathematical integer.

-   **[cos(decimalAngle)](#cosdecimalangle)**  


    Returns the trigonometric cosine of the angle specified by _decimalAngle_.

-   **[cos(doubleAngle)](#cosdoubleangle)**  


    Returns the trigonometric cosine of the angle specified by _doubleAngle_.

-   **[cosh(decimalAngle)](#coshdecimalangle)**  


    Returns the hyperbolic cosine of _decimalAngle_. The hyperbolic cosine of _d_ is defined to be (*e*^x + *e*^-x)/2 where *e* is Euler's number.

-   **[cosh(doubleAngle)](#coshdoubleangle)**  


    Returns the hyperbolic cosine of _doubleAngle_. The hyperbolic cosine of _d_ is defined to be (*e*^x + *e*^-x)/2 where *e* is Euler's number.

-   **[exp(exponentDecimal)](#expexponentdecimal)**  


    Returns Euler's number *e* raised to the power of the specified Decimal.

-   **[exp(exponentDouble)](#expexponentdouble)**  


    Returns Euler's number *e* raised to the power of the specified Double.

-   **[floor(decimalValue)](#floordecimalvalue)**  


    Returns the largest (closest to positive infinity) Decimal that is not greater than the argument and is equal to a mathematical integer.

-   **[floor(doubleValue)](#floordoublevalue)**  


    Returns the largest (closest to positive infinity) Double that is not greater than the argument and is equal to a mathematical integer.

-   **[log(decimalValue)](#logdecimalvalue)**  


    Returns the natural logarithm (base *e*) of the specified Decimal.

-   **[log(doubleValue)](#logdoublevalue)**  


    Returns the natural logarithm (base *e*) of the specified Double.

-   **[log10(decimalValue)](#log10decimalvalue)**  


    Returns the logarithm (base *10*) of the specified Decimal.

-   **[log10(doubleValue)](#log10doublevalue)**  


    Returns the logarithm (base *10*) of the specified Double.

-   **[max(decimalValue1, decimalValue2)](#maxdecimalvalue1-decimalvalue2)**  


    Returns the larger of the two specified Decimals.

-   **[max(doubleValue1, doubleValue2)](#maxdoublevalue1-doublevalue2)**  


    Returns the larger of the two specified Doubles.

-   **[max(integerValue1, integerValue2)](#maxintegervalue1-integervalue2)**  


    Returns the larger of the two specified Integers.

-   **[max(longValue1, longValue2)](#maxlongvalue1-longvalue2)**  


    Returns the larger of the two specified Longs.

-   **[min(decimalValue1, decimalValue2)](#mindecimalvalue1-decimalvalue2)**  


    Returns the smaller of the two specified Decimals.

-   **[min(doubleValue1, doubleValue2)](#mindoublevalue1-doublevalue2)**  


    Returns the smaller of the two specified Doubles.

-   **[min(integerValue1, integerValue2)](#minintegervalue1-integervalue2)**  


    Returns the smaller of the two specified Integers.

-   **[min(longValue1, longValue2)](#minlongvalue1-longvalue2)**  


    Returns the smaller of the two specified Longs.

-   **[mod(integerValue1, integerValue2)](#modintegervalue1-integervalue2)**  


    Returns the remainder of _integerValue1_ divided by _integerValue2_.

-   **[mod(longValue1, longValue2)](#modlongvalue1-longvalue2)**  


    Returns the remainder of _longValue1_ divided by _longValue2_.

-   **[pow(doubleValue, exponent)](#powdoublevalue-exponent)**  


    Returns the value of the first Double raised to the power of _exponent_.

-   **[random()](#random)**  


    Returns a positive Double that is greater than or equal to 0.0 and less than 1.0.

-   **[rint(decimalValue)](#rintdecimalvalue)**  


    Returns the value that is closest in value to _decimalValue_ and is equal to a mathematical integer.

-   **[rint(doubleValue)](#rintdoublevalue)**  


    Returns the value that is closest in value to _doubleValue_ and is equal to a mathematical integer.

-   **[round(doubleValue)](#rounddoublevalue)**  


    Do not use. This method is deprecated as of the Winter '08 release. Instead, use `Math.roundToLong`. Returns the closest Integer to the specified Double. If the result is less than -2,147,483,648 or greater than 2,147,483,647, Apex generates an error.

-   **[round(decimalValue)](#rounddecimalvalue)**  


    Returns the rounded approximation of this Decimal. The number is rounded to zero decimal places using half-even rounding mode, that is, it rounds towards the “nearest neighbor” unless both neighbors are equidistant, in which case, this mode rounds towards the even neighbor. If the result is less than -2,147,483,648 or greater than 2,147,483,647, Apex generates an error.

-   **[roundToLong(decimalValue)](#roundtolongdecimalvalue)**  


    Returns the rounded approximation of this Decimal. The number is rounded to zero decimal places using half-even rounding mode, that is, it rounds towards the “nearest neighbor” unless both neighbors are equidistant, in which case, this mode rounds towards the even neighbor.

-   **[roundToLong(doubleValue)](#roundtolongdoublevalue)**  


    Returns the closest Long to the specified Double.

-   **[signum(decimalValue)](#signumdecimalvalue)**  


    Returns the signum function of the specified Decimal, which is 0 if _decimalValue_ is 0, 1.0 if _decimalValue_ is greater than 0, -1.0 if _decimalValue_ is less than 0.

-   **[signum(doubleValue)](#signumdoublevalue)**  


    Returns the signum function of the specified Double, which is 0 if _doubleValue_ is 0, 1.0 if _doubleValue_ is greater than 0, -1.0 if _doubleValue_ is less than 0.

-   **[sin(decimalAngle)](#sindecimalangle)**  


    Returns the trigonometric sine of the angle specified by _decimalAngle_.

-   **[sin(doubleAngle)](#sindoubleangle)**  


    Returns the trigonometric sine of the angle specified by _doubleAngle_.

-   **[sinh(decimalAngle)](#sinhdecimalangle)**  


    Returns the hyperbolic sine of _decimalAngle_. The hyperbolic sine of _decimalAngle_ is defined to be (*e*^x - *e*^-x)/2 where *e* is Euler's number.

-   **[sinh(doubleAngle)](#sinhdoubleangle)**  


    Returns the hyperbolic sine of _doubleAngle_. The hyperbolic sine of _doubleAngle_ is defined to be (*e*^x - *e*^-x)/2 where *e* is Euler's number.

-   **[sqrt(decimalValue)](#sqrtdecimalvalue)**  


    Returns the correctly rounded positive square root of _decimalValue_.

-   **[sqrt(doubleValue)](#sqrtdoublevalue)**  


    Returns the correctly rounded positive square root of _doubleValue_.

-   **[tan(decimalAngle)](#tandecimalangle)**  


    Returns the trigonometric tangent of the angle specified by _decimalAngle_.

-   **[tan(doubleAngle)](#tandoubleangle)**  


    Returns the trigonometric tangent of the angle specified by _doubleAngle_.

-   **[tanh(decimalAngle)](#tanhdecimalangle)**  


    Returns the hyperbolic tangent of _decimalAngle_. The hyperbolic tangent of _decimalAngle_ is defined to be (*e*^x - *e*^-x)/(*e*^x + *e*^-x) where *e* is Euler's number. In other words, it is equivalent to `sinh(x)/cosinh(x)`. The absolute value of the exact `tanh` is always less than 1.

-   **[tanh(doubleAngle)](#tanhdoubleangle)**  


    Returns the hyperbolic tangent of _doubleAngle_. The hyperbolic tangent of _doubleAngle_ is defined to be (*e*^x - *e*^-x)/(*e*^x + *e*^-x) where *e* is Euler's number. In other words, it is equivalent to `sinh(x)/cosinh(x)`. The absolute value of the exact `tanh` is always less than 1.


### abs(decimalValue)

Returns the absolute value of the specified Decimal.

#### Signature

`public static Decimal abs(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### abs(doubleValue)

Returns the absolute value of the specified Double.

#### Signature

`public static Double abs(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### abs(integerValue)

Returns the absolute value of the specified Integer.

#### Signature

`public static Integer abs(Integer integerValue)`



#### Parameters

-   **_integerValue_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Integer i = -42;
Integer i2 = math.abs(i);
Assert.areEqual(42, i2);
```

### abs(longValue)

Returns the absolute value of the specified Long.

#### Signature

`public static Long abs(Long longValue)`



#### Parameters

-   **_longValue_**:

    Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)


#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

### acos(decimalAngle)

Returns the arc cosine of an angle, in the range of 0.0 through *pi*.

#### Signature

`public static Decimal acos(Decimal decimalAngle)`



#### Parameters

-   **_decimalAngle_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### acos(doubleAngle)

Returns the arc cosine of an angle, in the range of 0.0 through *pi*.

#### Signature

`public static Double acos(Double doubleAngle)`



#### Parameters

-   **_doubleAngle_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### asin(decimalAngle)

Returns the arc sine of an angle, in the range of -*pi*/2 through *pi*/2.

#### Signature

`public static Decimal asin(Decimal decimalAngle)`



#### Parameters

-   **_decimalAngle_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### asin(doubleAngle)

Returns the arc sine of an angle, in the range of -*pi*/2 through *pi*/2.

#### Signature

`public static Double asin(Double doubleAngle)`



#### Parameters

-   **_doubleAngle_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### atan(decimalAngle)

Returns the arc tangent of an angle, in the range of -*pi*/2 through *pi*/2.

#### Signature

`public static Decimal atan(Decimal decimalAngle)`



#### Parameters

-   **_decimalAngle_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### atan(doubleAngle)

Returns the arc tangent of an angle, in the range of -*pi*/2 through *pi*/2.

#### Signature

`public static Double atan(Double doubleAngle)`



#### Parameters

-   **_doubleAngle_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### atan2(xCoordinate, yCoordinate)

Converts rectangular coordinates (_xCoordinate_ and _yCoordinate_) to polar (_r_ and _theta_). This method computes the phase _theta_ by computing an arc tangent of _xCoordinate_/_yCoordinate_ in the range of -*pi* to *pi*.

#### Signature

`public static Decimal atan2(Decimal xCoordinate, Decimal yCoordinate)`



#### Parameters

-   **_xCoordinate_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

-   **_yCoordinate_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### atan2(xCoordinate, yCoordinate)

Converts rectangular coordinates (_xCoordinate_ and _yCoordinate_) to polar (_r_ and _theta_). This method computes the phase _theta_ by computing an arc tangent of _xCoordinate_/_yCoordinate_ in the range of -*pi* to *pi*.

#### Signature

`public static Double atan2(Double xCoordinate, Double yCoordinate)`



#### Parameters

-   **_xCoordinate_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

-   **_yCoordinate_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### cbrt(decimalValue)

Returns the cube root of the specified Decimal. The cube root of a negative value is the negative of the cube root of that value's magnitude.

#### Signature

`public static Decimal cbrt(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### cbrt(doubleValue)

Returns the cube root of the specified Double. The cube root of a negative value is the negative of the cube root of that value's magnitude.

#### Signature

`public static Double cbrt(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### ceil(decimalValue)

Returns the smallest (closest to negative infinity) Decimal that is not less than the argument and is equal to a mathematical integer.

#### Signature

`public static Decimal ceil(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### ceil(doubleValue)

Returns the smallest (closest to negative infinity) Double that is not less than the argument and is equal to a mathematical integer.

#### Signature

`public static Double ceil(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### cos(decimalAngle)

Returns the trigonometric cosine of the angle specified by _decimalAngle_.

#### Signature

`public static Decimal cos(Decimal decimalAngle)`



#### Parameters

-   **_decimalAngle_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### cos(doubleAngle)

Returns the trigonometric cosine of the angle specified by _doubleAngle_.

#### Signature

`public static Double cos(Double doubleAngle)`



#### Parameters

-   **_doubleAngle_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### cosh(decimalAngle)

Returns the hyperbolic cosine of _decimalAngle_. The hyperbolic cosine of _d_ is defined to be (*e*^x + *e*^-x)/2 where *e* is Euler's number.

#### Signature

`public static Decimal cosh(Decimal decimalAngle)`



#### Parameters

-   **_decimalAngle_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### cosh(doubleAngle)

Returns the hyperbolic cosine of _doubleAngle_. The hyperbolic cosine of _d_ is defined to be (*e*^x + *e*^-x)/2 where *e* is Euler's number.

#### Signature

`public static Double cosh(Double doubleAngle)`



#### Parameters

-   **_doubleAngle_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### exp(exponentDecimal)

Returns Euler's number *e* raised to the power of the specified Decimal.

#### Signature

`public static Decimal exp(Decimal exponentDecimal)`



#### Parameters

-   **_exponentDecimal_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### exp(exponentDouble)

Returns Euler's number *e* raised to the power of the specified Double.

#### Signature

`public static Double exp(Double exponentDouble)`



#### Parameters

-   **_exponentDouble_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### floor(decimalValue)

Returns the largest (closest to positive infinity) Decimal that is not greater than the argument and is equal to a mathematical integer.

#### Signature

`public static Decimal floor(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### floor(doubleValue)

Returns the largest (closest to positive infinity) Double that is not greater than the argument and is equal to a mathematical integer.

#### Signature

`public static Double floor(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### log(decimalValue)

Returns the natural logarithm (base *e*) of the specified Decimal.

#### Signature

`public static Decimal log(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### log(doubleValue)

Returns the natural logarithm (base *e*) of the specified Double.

#### Signature

`public static Double log(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### log10(decimalValue)

Returns the logarithm (base *10*) of the specified Decimal.

#### Signature

`public static Decimal log10(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### log10(doubleValue)

Returns the logarithm (base *10*) of the specified Double.

#### Signature

`public static Double log10(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### max(decimalValue1, decimalValue2)

Returns the larger of the two specified Decimals.

#### Signature

`public static Decimal max(Decimal decimalValue1, Decimal decimalValue2)`



#### Parameters

-   **_decimalValue1_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

-   **_decimalValue2_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

#### Example


```apex
Decimal larger = math.max(12.3, 156.6);
Assert.areEqual(156.6, larger);
```

### max(doubleValue1, doubleValue2)

Returns the larger of the two specified Doubles.

#### Signature

`public static Double max(Double doubleValue1, Double doubleValue2)`



#### Parameters

-   **_doubleValue1_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

-   **_doubleValue2_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### max(integerValue1, integerValue2)

Returns the larger of the two specified Integers.

#### Signature

`public static Integer max(Integer integerValue1, Integer integerValue2)`



#### Parameters

-   **_integerValue1_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

-   **_integerValue2_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### max(longValue1, longValue2)

Returns the larger of the two specified Longs.

#### Signature

`public static Long max(Long longValue1, Long longValue2)`



#### Parameters

-   **_longValue1_**:

    Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

-   **_longValue2_**:

    Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)


#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

### min(decimalValue1, decimalValue2)

Returns the smaller of the two specified Decimals.

#### Signature

`public static Decimal min(Decimal decimalValue1, Decimal decimalValue2)`



#### Parameters

-   **_decimalValue1_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

-   **_decimalValue2_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

#### Example


```apex
Decimal smaller = math.min(12.3, 156.6);
Assert.areEqual(12.3, smaller);
```

### min(doubleValue1, doubleValue2)

Returns the smaller of the two specified Doubles.

#### Signature

`public static Double min(Double doubleValue1, Double doubleValue2)`



#### Parameters

-   **_doubleValue1_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

-   **_doubleValue2_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### min(integerValue1, integerValue2)

Returns the smaller of the two specified Integers.

#### Signature

`public static Integer min(Integer integerValue1, Integer integerValue2)`



#### Parameters

-   **_integerValue1_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

-   **_integerValue2_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### min(longValue1, longValue2)

Returns the smaller of the two specified Longs.

#### Signature

`public static Long min(Long longValue1, Long longValue2)`



#### Parameters

-   **_longValue1_**:

    Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

-   **_longValue2_**:

    Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)


#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

### mod(integerValue1, integerValue2)

Returns the remainder of _integerValue1_ divided by _integerValue2_.

#### Signature

`public static Integer mod(Integer integerValue1, Integer integerValue2)`



#### Parameters

-   **_integerValue1_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

-   **_integerValue2_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Integer remainder = math.mod(12, 2);
Assert.areEqual(0, remainder);

Integer remainder2 = math.mod(8, 3);
Assert.areEqual(2, remainder2);
```

### mod(longValue1, longValue2)

Returns the remainder of _longValue1_ divided by _longValue2_.

#### Signature

`public static Long mod(Long longValue1, Long longValue2)`



#### Parameters

-   **_longValue1_**:

    Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

-   **_longValue2_**:

    Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)


#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

### pow(doubleValue, exponent)

Returns the value of the first Double raised to the power of _exponent_.

#### Signature

`public static Double pow(Double doubleValue, Double exponent)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

-   **_exponent_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### random()

Returns a positive Double that is greater than or equal to 0.0 and less than 1.0.

#### Signature

`public static Double random()`



#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### rint(decimalValue)

Returns the value that is closest in value to _decimalValue_ and is equal to a mathematical integer.

#### Signature

`public static Decimal rint(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### rint(doubleValue)

Returns the value that is closest in value to _doubleValue_ and is equal to a mathematical integer.

#### Signature

`public static Double rint(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### round(doubleValue)

Do not use. This method is deprecated as of the Winter '08 release. Instead, use `Math.roundToLong`. Returns the closest Integer to the specified Double. If the result is less than -2,147,483,648 or greater than 2,147,483,647, Apex generates an error.

#### Signature

`public static Integer round(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### round(decimalValue)

Returns the rounded approximation of this Decimal. The number is rounded to zero decimal places using half-even rounding mode, that is, it rounds towards the “nearest neighbor” unless both neighbors are equidistant, in which case, this mode rounds towards the even neighbor. If the result is less than -2,147,483,648 or greater than 2,147,483,647, Apex generates an error.

#### Signature

`public static Integer round(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

Note that this rounding mode statistically minimizes cumulative error when applied repeatedly over a sequence of calculations.

#### Example


```apex
Decimal d1 = 4.5;
Integer i1 = Math.round(d1);
Assert.areEqual(4, i1);

Decimal d2 = 5.5;
Integer i2 = Math.round(d2);
Assert.areEqual(6, i2);

```

### roundToLong(decimalValue)

Returns the rounded approximation of this Decimal. The number is rounded to zero decimal places using half-even rounding mode, that is, it rounds towards the “nearest neighbor” unless both neighbors are equidistant, in which case, this mode rounds towards the even neighbor.

#### Signature

`public static Long roundToLong(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

#### Usage

Note that this rounding mode statistically minimizes cumulative error when applied repeatedly over a sequence of calculations.

#### Example


```apex
Decimal d1 = 4.5;
Long i1 = Math.roundToLong(d1);
Assert.areEqual(4, i1);

Decimal d2 = 5.5;
Long i2 = Math.roundToLong(d2);
Assert.areEqual(6, i2);
```

### roundToLong(doubleValue)

Returns the closest Long to the specified Double.

#### Signature

`public static Long roundToLong(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

### signum(decimalValue)

Returns the signum function of the specified Decimal, which is 0 if _decimalValue_ is 0, 1.0 if _decimalValue_ is greater than 0, -1.0 if _decimalValue_ is less than 0.

#### Signature

`public static Decimal signum(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### signum(doubleValue)

Returns the signum function of the specified Double, which is 0 if _doubleValue_ is 0, 1.0 if _doubleValue_ is greater than 0, -1.0 if _doubleValue_ is less than 0.

#### Signature

`public static Double signum(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### sin(decimalAngle)

Returns the trigonometric sine of the angle specified by _decimalAngle_.

#### Signature

`public static Decimal sin(Decimal decimalAngle)`



#### Parameters

-   **_decimalAngle_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### sin(doubleAngle)

Returns the trigonometric sine of the angle specified by _doubleAngle_.

#### Signature

`public static Double sin(Double doubleAngle)`



#### Parameters

-   **_doubleAngle_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### sinh(decimalAngle)

Returns the hyperbolic sine of _decimalAngle_. The hyperbolic sine of _decimalAngle_ is defined to be (*e*^x - *e*^-x)/2 where *e* is Euler's number.

#### Signature

`public static Decimal sinh(Decimal decimalAngle)`



#### Parameters

-   **_decimalAngle_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### sinh(doubleAngle)

Returns the hyperbolic sine of _doubleAngle_. The hyperbolic sine of _doubleAngle_ is defined to be (*e*^x - *e*^-x)/2 where *e* is Euler's number.

#### Signature

`public static Double sinh(Double doubleAngle)`



#### Parameters

-   **_doubleAngle_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### sqrt(decimalValue)

Returns the correctly rounded positive square root of _decimalValue_.

#### Signature

`public static Decimal sqrt(Decimal decimalValue)`



#### Parameters

-   **_decimalValue_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### sqrt(doubleValue)

Returns the correctly rounded positive square root of _doubleValue_.

#### Signature

`public static Double sqrt(Double doubleValue)`



#### Parameters

-   **_doubleValue_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### tan(decimalAngle)

Returns the trigonometric tangent of the angle specified by _decimalAngle_.

#### Signature

`public static Decimal tan(Decimal decimalAngle)`



#### Parameters

-   **_decimalAngle_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### tan(doubleAngle)

Returns the trigonometric tangent of the angle specified by _doubleAngle_.

#### Signature

`public static Double tan(Double doubleAngle)`



#### Parameters

-   **_doubleAngle_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### tanh(decimalAngle)

Returns the hyperbolic tangent of _decimalAngle_. The hyperbolic tangent of _decimalAngle_ is defined to be (*e*^x - *e*^-x)/(*e*^x + *e*^-x) where *e* is Euler's number. In other words, it is equivalent to `sinh(x)/cosinh(x)`. The absolute value of the exact `tanh` is always less than 1.

#### Signature

`public static Decimal tanh(Decimal decimalAngle)`



#### Parameters

-   **_decimalAngle_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

### tanh(doubleAngle)

Returns the hyperbolic tangent of _doubleAngle_. The hyperbolic tangent of _doubleAngle_ is defined to be (*e*^x - *e*^-x)/(*e*^x + *e*^-x) where *e* is Euler's number. In other words, it is equivalent to `sinh(x)/cosinh(x)`. The absolute value of the exact `tanh` is always less than 1.

#### Signature

`public static Double tanh(Double doubleAngle)`



#### Parameters

-   **_doubleAngle_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

