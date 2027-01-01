---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9c19a4065d61be692a14f6f94fc0b13b77f242458fa83c08e7c91f82da89e7fc
title: Using the this Keyword
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_classes_keywords_this.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_this.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ece6f3d0b5ccb454238ef4db3d3a8bbc333d74a8d3e0c5a441edeaa6653ec44f
---
# Using the this Keyword

There are two different ways of using the this keyword.

You can use the this keyword in dot notation, without parenthesis, to represent the current instance of the class in which it appears. Use this form of the this keyword to access instance variables and methods. For example:

public with sharing class myTestThis {

string s;
  {
      this.s = 'TestString';
  }
}

In the above example, the class myTestThis declares an instance variable s. The initialization code populates the variable using the this keyword.

Or you can use the this keyword to do constructor chaining, that is, in one constructor, call another constructor. In this format, use the this keyword with parentheses. For example:

public with sharing class testThis {

// First constructor for the class. It requires a string parameter.
   public testThis(string s2) {
   }

// Second constructor for the class. It does not require a parameter.
// This constructor calls the first constructor using the this keyword.
   public testThis() {
       this('None');
   }
}

When you use the this keyword in a constructor to do constructor chaining, it must be the first statement in the constructor.

- [← Previous](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_super.htm "Using the super Keyword")
- [Next →](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_transient.htm "Using the transient Keyword")