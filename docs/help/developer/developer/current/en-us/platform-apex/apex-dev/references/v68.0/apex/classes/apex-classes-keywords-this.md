---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd7d0f41138925a7a3551c66b65aa1a8364c882d97fbbc0c0ae70a735d30433a
title: Using the this Keyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-keywords-this.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-this.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c55a695184fb5ef2b33257e85fe98b6e3dc6a142899263431d56d45ed4b5904
products:
  - Salesforce Platform
---

# Using the this Keyword

There are two different ways of using the `this` keyword.

You can use the `this` keyword in dot notation, without parenthesis, to represent the current instance of the class in which it appears. Use this form of the `this` keyword to access instance variables and methods. For example:



```apex
public with sharing class myTestThis {

string s;
  {
      this.s = 'TestString';
  }
}
```

In the above example, the class `myTestThis` declares an instance variable `s`. The initialization code populates the variable using the `this` keyword.

Or you can use the `this` keyword to do constructor chaining, that is, in one constructor, call another constructor. In this format, use the `this` keyword with parentheses. For example:



```apex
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
```

When you use the `this` keyword in a constructor to do constructor chaining, it must be the first statement in the constructor.
