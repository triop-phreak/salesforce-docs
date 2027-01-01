---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7c8bb41beccdc8690ffdfcdf1048da05a3bbf60422898ec0d64ec7a2e48d8762
title: Name Shadowing
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_classes_name_shadowing.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_name_shadowing.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e92db99bd2bf8985f5e1acdf086a485bb65ccf80770365dbc74896cfff2fa17d
---
# Name Shadowing

A member variable can be shadowed by a local variable, especially a method parameter. The parameter can use the same name as the field. Use this to refer to the field, and the bare name to refer to the parameter.

public with sharing class Shadow {
    String s;

    public Shadow(String s) {
        this.s = s; // this.s is the field; s is the constructor argument
    }

    public void setS(String s) {
        this.s = s; // this.s is the field; s is the method argument
    }
}

A member variable in a subclass can shadow a member variable with the same name in a parent class. This can happen when the two classes are in different top-level classes and written by different teams. The compile-time type of the reference determines which field you get. To read the parent’s value, assign the object to a parent-class reference first.

Create this parent class.

public virtual with sharing class FieldShadowParent {
    public String label = 'parent';
}

Then create this subclass, which declares its own label.

public with sharing class FieldShadowChild extends FieldShadowParent {
    public String label = 'child';
}

This snippet shows the two fields. Run it after you create both classes.

FieldShadowChild childRef = new FieldShadowChild();
String fromChild = childRef.label; // child

FieldShadowParent parentRef = childRef;
String fromParent = parentRef.label; // parent

Static variables can also be shadowed across the class hierarchy. If a parent class defines a static variable, a subclass can declare a static variable with the same name. Inside the subclass, the bare name refers to the subclass static. Prefix the name with the parent class to get the parent’s value.

Create this parent class.

public virtual with sharing class StaticShadowParent {
    public static final String KIND = 'parent';
}

Then create this subclass.

public with sharing class StaticShadowChild extends StaticShadowParent {
    public static final String KIND = 'child';

    public static String fromThisClass() {
        return KIND; // child
    }

    public static String fromParentClass() {
        return StaticShadowParent.KIND; // parent
    }
}

Static variables cannot be referenced through a class instance. Use the variable name by itself (inside that class) or prefix it with the class name.

String fromChild = StaticShadowChild.KIND; // child
String fromParent = StaticShadowParent.KIND; // parent

StaticShadowChild instance = new StaticShadowChild();
// String fromInstance = instance.KIND; // Illegal. Use the class name, not an instance.

- [← Previous](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_naming_conventions.htm "Naming Conventions")