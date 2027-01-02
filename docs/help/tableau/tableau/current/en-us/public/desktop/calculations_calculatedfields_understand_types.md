---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2d59273d6b6df2b9d51561216eb047e632448eef772ad66cbf274b69ade3897
title: Types of Calculations in Tableau
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/calculations_calculatedfields_understand_types.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/calculations_calculatedfields_understand_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfd3a7df741086942996bffb5e2c55b19572a25a229dc13bf3349dcbcf89e348
description: "Understand the three calculation types in Tableau: basic expressions, LOD expressions, and table calculations."
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Types of Calculations in Tableau

This article explains the types of calculations you can use in Tableau. You'll learn the difference between each calculation and how they are computed.

There are three main types of calculations you can use to create calculated fields in Tableau:

- [Basic expressions](#Basic)
- [Level of Detail (LOD) expressions](#LOD)
- [Table calculations](#Table)

### Basic expressions

Basic expressions allow you to transform values or members at the data source level of detail (a row-level calculation) or at the visualization level of detail (an aggregate calculation).

For example, consider the following sample table, which contains data on two fantasy authors and their books. Perhaps you want to create a column with only the author's last name and a column that displays how many books are in each series.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book Name</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Series</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Year Released</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #a9a9a9;"><b>Author</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Lion, the Witch and the Wardrobe</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1950</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S. Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Prince Caspian: The Return to Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1951</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S. Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Voyage of the Dawn Treader</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1952</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S. Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Silver Chair</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1953</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S. Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Horse and His Boy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1954</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S. Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Magician's Nephew</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1955</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S. Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Last Battle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1956</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">C.S. Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Daughter of the Forest</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1999</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Juliet Marillier</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Son of the Shadows</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Juliet Marillier</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Child of the Prophecy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2001</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Juliet Marillier</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Heir of Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2008</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Juliet Marillier</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">12</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Seer of Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2010</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Juliet Marillier</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">13</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flame of Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Juliet Marillier</td></tr></tbody></table>

  

#### Row-level calculations

To create a column that displays the author's last name for every row in the data source, you can use the following row-level calculation that splits on a space:

`SPLIT([Author], '', 2 )`

The result can be seen below. The new column, titled **Author Last Name** is shown on the far right. The colors demonstrate the level of detail the calculation is performed at. In this case, the calculation is performed at the row-level of the data source, so each row is colored separately.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book Name</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Series</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Year Released</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Author</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #a9a9a9;"><b>Author Last Name</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Lion, the Witch and the Wardrobe</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1950</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #f08080;">Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Prince Caspian: The Return to Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1951</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffd700;">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffd700;">Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Voyage of the Dawn Treader</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1952</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffff00;">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffff00;">Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Silver Chair</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1953</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #c4ff00;">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #c4ff00;">Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Horse and His Boy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1954</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #7fff00;">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #7fff00;">Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Magician's Nephew</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1955</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #40e0d0;">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #40e0d0;">Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Last Battle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1956</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #00bfff;">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00bfff;">Lewis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Daughter of the Forest</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1999</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ab97d4;">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ab97d4;">Marillier</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Son of the Shadows</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #da84d7;">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da84d7;">Marillier</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Child of the Prophecy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2001</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ee82ee;">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ee82ee;">Marillier</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Heir of Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2008</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ff006e;">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ff006e;">Marillier</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">12</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Seer of Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2010</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dc143c;">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dc143c;">Marillier</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">13</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flame of Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ff8c00;">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ff8c00;">Marillier</td></tr></tbody></table>

  

#### Aggregate calculations

To create a column that displays how many books are in each series, you can use the following aggregate calculation:

`COUNT([Series])`

The result can be seen below. The new column, titled **Number of Books in Series - at Series level of detail** shows how that calculation would be performed at the Series level of detail in the view. The colors help demonstrate the level of detail in which the calculation is being performed.

<table class="table--plain">
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;text-align: left;"><b>Series</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #a9a9a9;"><b>Number of Books in Series - at Series level of detail</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">The Chronicles of Narnia</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="7" style="background-color: #f08080;">7</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">The Chronicles of Narnia</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">The Chronicles of Narnia</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">The Chronicles of Narnia</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">The Chronicles of Narnia</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">The Chronicles of Narnia</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;text-align: left;">The Chronicles of Narnia</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">Sevenwaters</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="6" style="background-color: #6495ed;">6</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">Sevenwaters</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">Sevenwaters</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">Sevenwaters</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">Sevenwaters</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;background-color: #6495ed;">Sevenwaters</td>
                        </tr>
                    </tbody>
                </table>  

In Tableau, the data looks like this:

![A table shows the aggregated book count in two series.](/tableau/current/en-us/public/desktop/en-us/Img/calcs_understand_aggregate1_new.png)

But if you drag in **Book Id**, (which is a more granular field), the calculation updates based on that new granularity since aggregate calculations are performed at the visualization level of detail.

![A table shows the number of books per series, with a row for each book.](/tableau/current/en-us/public/desktop/en-us/Img/calcs_understand_aggregate2_new.png)

### Level of Detail (LOD) expressions

Just like basic expressions , LOD expressions allow you to compute values at the data source level and the visualization level. However, LOD expressions give you even more control on the level of granularity you want to compute. They can be performed at a more granular level (INCLUDE), a less granular level (EXCLUDE), or an entirely independent level (FIXED).

For more information, see [Create Level of Detail Expressions in Tableau](https://help.tableau.com/current/public/desktop/en-us/calculations_calculatedfields_lod.htm).

For example, consider the same sample table as [above](#sample). If you wanted to compute when a book series was launched, you might use the following LOD expression:

`{ FIXED [Series]:(MIN([Year Released]))}`

The result can be seen below. The new column, titled **Series Launched**, displays the minimum year for each series. The colors help demonstrate the level of detail in which the calculation is being applied.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book Name</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Series</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Year Released</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Author</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #a9a9a9;"><b>Series Launched</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Lion, the Witch and the Wardrobe</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #da70d6;">1950</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Prince Caspian: The Return to Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1951</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Voyage of the Dawn Treader</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1952</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Silver Chair</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1953</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Horse and His Boy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1954</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Magician's Nephew</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1955</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Last Battle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1956</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #da70d6;">1950</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Daughter of the Forest</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #00ff00;">1999</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Son of the Shadows</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Child of the Prophecy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2001</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Heir of Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2008</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">12</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Seer of Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2010</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">13</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flame of Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2012</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #00ff00;">1999</td></tr></tbody></table>

  

In Tableau, the calculation remains at the Series level of detail since it uses the FIXED function.

![Viz showing the date 1950 for The Chronicles of Narnia and 1999 for Sevenwaters](/tableau/current/en-us/public/desktop/en-us/Img/calcs_understand_lod1_new.png)

If you add another field to the view (which adds more granularity) the values for the calculation are not affected, unlike an aggregate calculation.

![Viz showing the date 1950 repeated for all Narnia books and 1999 for all Sevenwaters books](/tableau/current/en-us/public/desktop/en-us/Img/calcs_understand_lod2_new.png)

### Table calculations

Table calculations allow you to transform values at the level of detail of the visualization only.

For more information, see [Transform Values with Table Calculations](https://help.tableau.com/current/public/desktop/en-us/calculations_tablecalculations.htm).

For example, consider the same sample table as [above](#sample). If you wanted to compute the number of years since the author released their last book, you might use the following table calculation:

`ATTR([Year Released]) - LOOKUP(ATTR([Year Released]), -1)`

The result is shown below. The new column, titled **Years Since Previous Book**, displays the number of years between the book released in that row and the book released in the previous row (on the far right-side of the column) and demonstrates how the table calculation is being computed (on the left-side of the column).

The colors help demonstrate how the table calculation is being computed. In this case, the table calculation is being computed down each pane.

**Note**: Depending on the table calculation and how it is being computed across the table, the results may vary. For more information, see [Transform Values with Table Calculations](https://help.tableau.com/current/public/desktop/en-us/calculations_tablecalculations.htm).

<table class="table--plain">
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book ID</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Book Name</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Series</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Year Released</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #a9a9a9;"><b>Author</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="3" style="background-color: #a9a9a9;">&nbsp;<b>Years Since Previous Book</b></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Lion, the Witch and the Wardrobe</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #f08080;">1950</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="2" style="text-align: center;background-color: #dcdcdc;">NULL</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Prince Caspian: The Return to Narnia</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffd700;">1951</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ffd700;">1951-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #f08080;">1950</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Voyage of the Dawn Treader</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffff00;">1952</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ffff00;">1952-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ffd700;">1951</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Silver Chair</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #c4ff00;">1953</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #c4ff00;">1953-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ffff00;">1952</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Horse and His Boy</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #7fff00;">1954</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #7fff00;">1954-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #c4ff00;">1953</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Magician's Nephew</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #40e0d0;">1955</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #40e0d0;">1955-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #7fff00;">1954</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Last Battle</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The Chronicles of Narnia</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #00bfff;">1956</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">C.S. Lewis</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #00bfff;">1956-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #40e0d0;">1955</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Daughter of the Forest</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ab97d4;">1999</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #dcdcdc;" colspan="2">NULL</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Son of the Shadows</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #da84d7;">2000</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #da84d7;">2000-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ab97d4;">1999</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Child of the Prophecy</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ee82ee;">2001</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ee82ee;">2001-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #da84d7;">2000</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">1</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">11</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Heir of Sevenwaters</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ff006e;">2008</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ff006e;">2008-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ee82ee;">2001</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">7</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">12</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Seer of Sevenwaters</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dc143c;">2010</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #dc143c;">2010-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ff006e;">2008</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">2</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">13</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flame of Sevenwaters</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sevenwaters</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ff8c00;">2012</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juliet Marillier</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #ff8c00;">2012-</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;background-color: #dc143c;">2010</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">2</td>
                        </tr>
                    </tbody>
                </table>  

In Tableau, the data looks like this:

![Viz showing the correct years since previous book for each book](/tableau/current/en-us/public/desktop/en-us/Img/calcs_understand_table1_new.png)

However, if you change the visualization in a way that affects the layout, such as removing a dimension from the view, the calculation values change.

For example, in the image below, **Author** is removed from the viz. Since the table calculation is computed by pane, removing Author changes the granularity and layout of the viz (instead of two panes there is now only one). The table calculation therefore calculates the time between 1956 and 1999.

![Viz showing incorrect years since previous book for the Sevenwaters books](/tableau/current/en-us/public/desktop/en-us/Img/calcs_understand_table2_new.png)

  

### Continue to [Choosing the Right Calculation Type](https://help.tableau.com/current/public/desktop/en-us/calculations_calculatedfields_understand_which.htm)

### See Also

[Understanding Calculations in Tableau](https://help.tableau.com/current/public/desktop/en-us/calculations_calculatedfields_understand.htm)

[Tips for Learning How to Create Calculations](https://help.tableau.com/current/public/desktop/en-us/calculations_calculatedfields_understand_formulas.htm)