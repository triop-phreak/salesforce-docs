---
product: DataWeave
version: 2.13
is-latest-version: true
---

# Dates (dw::core::Dates)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This module contains functions for creating and manipulating dates.

To use this module, you must import it to your DataWeave code, for example, by adding the line
`import * from dw::core::Dates` to the header of your DataWeave script.

_Introduced in DataWeave version 2.4.0._

## Functions

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="dw-dates-functions-atbeginningofday">atBeginningOfDay</a></p></td><td><p>Returns a new <code>DateTime</code> value that changes the <code>Time</code> value in the input to the beginning of the specified <em>day</em>.</p></td></tr><tr><td><p><a href="dw-dates-functions-atbeginningofhour">atBeginningOfHour</a></p></td><td><p>Returns a new <code>DateTime</code> value that changes the <code>Time</code> value in the input to the beginning of the specified <em>hour</em>.</p></td></tr><tr><td><p><a href="dw-dates-functions-atbeginningofmonth">atBeginningOfMonth</a></p></td><td><p>Returns a new <code>DateTime</code> value that changes the <code>Day</code> value from the input to the first day of the specified <em>month</em>. It also sets the <code>Time</code> value to <code>00:00:00</code>.</p></td></tr><tr><td><p><a href="dw-dates-functions-atbeginningofweek">atBeginningOfWeek</a></p></td><td><p>Returns a new <code>DateTime</code> value that changes the <code>Day</code> and <code>Time</code> values from the input to the beginning of the first day of the specified <em>week</em>.</p></td></tr><tr><td><p><a href="dw-dates-functions-atbeginningofyear">atBeginningOfYear</a></p></td><td><p>Takes a <code>DateTime</code> value as input and returns a <code>DateTime</code> value for the first day of the <em>year</em> specified in the input. It also sets the <code>Time</code> value to <code>00:00:00</code>.</p></td></tr><tr><td><p><a href="dw-dates-functions-date">date</a></p></td><td><p>Creates a <code>Date</code> value from values specified for <code>year</code>, <code>month</code>, and <code>day</code> fields.</p></td></tr><tr><td><p><a href="dw-dates-functions-datetime">dateTime</a></p></td><td><p>Creates a <code>DateTime</code> value from values specified for <code>year</code>, <code>month</code>, <code>day</code>, <code>hour</code>, <code>minutes</code>, <code>seconds</code>, and <code>timezone</code> fields.</p></td></tr><tr><td><p><a href="dw-dates-functions-localdatetime">localDateTime</a></p></td><td><p>Creates a <code>LocalDateTime</code> value from values specified for <code>year</code>, <code>month</code>, <code>day</code>, <code>hour</code>, <code>minutes</code>, and <code>seconds</code> fields.</p></td></tr><tr><td><p><a href="dw-dates-functions-localtime">localTime</a></p></td><td><p>Creates a <code>LocalTime</code> value from values specified for <code>hour</code>, <code>minutes</code>, and <code>seconds</code> fields.</p></td></tr><tr><td><p><a href="dw-dates-functions-time">time</a></p></td><td><p>Creates a <code>Time</code> value from values specified for <code>hour</code>, <code>minutes</code>, <code>seconds</code>, and <code>timezone</code> fields.</p></td></tr><tr><td><p><a href="dw-dates-functions-today">today</a></p></td><td><p>Returns the date for today as a <code>Date</code> type.</p></td></tr><tr><td><p><a href="dw-dates-functions-tomorrow">tomorrow</a></p></td><td><p>Returns the date for tomorrow as a <code>Date</code> type.</p></td></tr><tr><td><p><a href="dw-dates-functions-yesterday">yesterday</a></p></td><td><p>Returns the date for yesterday as a <code>Date</code> type.</p></td></tr></tbody></table>

## Types

- [Dates Types](dw-dates-types)
