---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0b59734c9c50f9a76dd85add26c46119fa7ce945ac507fce77774f41ab4eccc
title: Represent Classes and Other Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_represent_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_represent_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40282fc630b04faeba50eb28944fc00e1be2fca475aada15b5e225abe144cd55
description: Identify how to set up courses and other programs in your school in the K-12 Architecture Kit.
products:
  - Education
release: "264"
---
# Represent Classes and Other Programs

Identify how to set up courses and other programs in your school in the K-12 Architecture Kit.

Elijah is ready to start third grade! He turned things around with the extra help he received at the end of second grade, and the staff at Valley Elementary want him to continue to shine. Let’s see how the school sets up the classes and programs that help him continue to learn and grow.

- **[The Basics of Classes and Programs](https://help.salesforce.com/s/articleView?id=sfdo.k12_represent_classes.htm&release=264.0.0&type=5)**  
    Use academic program accounts to represent classes, programs, and activities.
- **[Describe Your School's Infrastructure](https://help.salesforce.com/s/articleView?id=sfdo.k12_represent_classes.htm&release=264.0.0&type=5)**  
    So far so good! Valley Elementary has defined its Courses. But what times of the year are these Courses offered? What days, times of day, and in which rooms or spaces are they held?
- **[A Closer Look at Classes and Programs](https://help.salesforce.com/s/articleView?id=sfdo.k12_represent_classes.htm&release=264.0.0&type=5)**  
    The Course Offering object uses term, time block, and facility records to create a specific instance of a course.
- **[Connect Students to Courses](https://help.salesforce.com/s/articleView?id=sfdo.k12_represent_classes.htm&release=264.0.0&type=5)**  
    Use the Course Connection object in K-12 Architecture Kit to associate a student with a course offering.
- **[Let's Review How K-12 Architecture Kit Represents Classes and Programs](https://help.salesforce.com/s/articleView?id=sfdo.k12_represent_classes.htm&release=264.0.0&type=5)**  
    Congratulations! We've given you a whole lot of information, and we realize following along can be challenging. Let's review what you've learned about the way Valley Elementary sets up grades, classes, and programs at their school. They used:

## The Basics of Classes and Programs

Use academic program accounts to represent classes, programs, and activities.

Earlier, we talked about different kinds of Accounts including Household Accounts (a container for people who live in the same household) and Educational Institution Accounts (a container for staff who work at the same place). For organizing data about classes and after-school programs, Valley Elementary uses yet another type of Account, _Academic Program Accounts._ Think of these Accounts as containers for classes and activities. For example, Valley Elementary uses six different Academic Program Account records to represent each grade from Kindergarten through fifth, and a single Schoolwide Assistance Academic Program Account record to represent support programs such as their after-school program.

The classes and activities themselves are represented by _Courses_. Here's a look at some of the Courses that are available at Valley Elementary and the way they organize them under Academic Program Accounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_note.png)

Note Note that a Course is not a specific instance of a class or activity that a student can enroll in; it doesn't have details about when or where a class is offered or who's teaching it. For that information, we'll take a look at Course Offerings, next. Then, in just a bit, we'll look a the way Valley Elementary enrolls students, like Elijah, in Courses.

- When school staff define the third-grade Courses offered, they create a Course record for every class and associate it with the Third Grade Academic Program Account record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_note.png)
    
    Note In elementary schools, Courses tend to be grade-level specific, so organizing them under grade-level specific Academic Program Accounts makes sense. However, if you're at a middle or high school, you might organize Courses under subject matter-specific Academic Department Accounts. For example, a high school might organize all of their school's biology Courses under a record called **Biology Academic Department Account**. It's entirely up to you to decide what suits your school's needs best.
- When staff define the support programs the school offers, they create additional Course records for each program and associate them with the Academic Program Account record called Schoolwide Assistance.

![Diagram of Academic Program Accounts as containers for Courses (like 3rd English or After-School Program)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/k12_architecture_kit/images/third-courses.jpg)

## Describe Your School's Infrastructure

So far so good! Valley Elementary has defined its Courses. But what times of the year are these Courses offered? What days, times of day, and in which rooms or spaces are they held?

Before building out the specific instances of Courses students can enroll in, Valley Elementary also defines:

- The periods of time during a school year when Courses are offered; we call these _Terms_.
- The periods of time during a school day when Courses can be held; we call these _Time Blocks_.
- The places where Courses are held; we call these _Facilities_.

Let's see how Valley Elementary sets up some of these records.

### Terms

A Term can be a quarter, a semester, or some other academic period that Courses are offered. Since Valley Elementary is on the semester system, they create two _Term records_ (Semester I 2018/2019 and Semester II 2018/2019). They also create a top-level Term record to represent the entire school year. The semester Terms are nested under the school year Term. Creating these different records allows the school to report on data for an entire school year, or for just a specific semester.

![Diagram of the Valley Elementary Educational Institution Account with a school-year Term and nested semester Terms](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/k12_architecture_kit/images/terms.jpg)

Terms are associated with an Account—in this case, the Valley Elementary Educational Institution Account. If Terms were the same for all schools in the Valley School District, we could associate Terms with the Valley School District Account instead, but since the high school follows a trimester schedule, we associate Terms with their school’s Account.

### Time Blocks

_Time Block records_ define the periods of time when activities _might_ occur at Valley Elementary. The school can use these records to connect Courses to specific blocks of time when they're offered. Let’s take a look at a sampling of some of their Time Block records.

![Diagram of the Valley Elementary Educational Institution Account with Time Block records (like 7:30 AM-8:10 AM)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/k12_architecture_kit/images/time-blocks.jpg)

### Facilities

_Facility records_ define the places where activities occur. The school can use these records to identify specific activity or Course locations. Here’s a small sampling of some of their Facility records.

![Diagram of the Valley Elementary Educational Institution Account with Facility records (like Room 201A or Library)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/k12_architecture_kit/images/facilities.jpg)

Notice that Valley Elementary associates Facility records for the individual locations directly with the Valley Elementary Account. Alternatively, they could have created a top-level Facility record called Valley Elementary Campus and nested individual locations under it. This might be helpful at large campuses with multiple structures.

## A Closer Look at Classes and Programs

The Course Offering object uses term, time block, and facility records to create a specific instance of a course.

We've learned a lot about the different elements that factor into planning for Courses. Now, let's see how it all comes together. We get a little into the weeds with a closer look at how K-12 Architecture Kit manages these details, but don’t worry, we’ll surface for air soon.

Let’s think about the first day students (and teachers) show up to a class. There are certain bits of information they’ll surely need to know, and K-12 Architecture Kit can be set up to capture it all. Questions might include: If I’m a teacher, who are my students? If I’m a student, who’s my teacher? In what room is the Course I’m teaching or attending? What time does the Course start?

All of this information is collected in records that we call _Course Offerings._

Course Offerings are specific instances of Courses. They’re what students enroll in. For example, 3rd English is a Course that’s offered every school year, but Third Grade ELA Semester I 2018/2019 is the Course Offering (a specific instance of the 3rd Grade Course) that students can enroll in this semester of this year.

Many details are captured in a Course Offering, including the:

- Term it’s offered (Semester I 2018/2019).
- Time Block when it’s held (8:15 AM-8:55 AM).
- Person (Contact) who’s teaching it (Mrs. Valentin).
- Facility where it’s held (Room 201A, which happens to be Mrs. Valentin’s home room).

Let's see what these pieces look like when they're all connected to each other.

![Diagram of the Third Grade Academic Program Account with related Course Offering objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/k12_architecture_kit/images/course-offering-details.jpg)

## Connect Students to Courses

Use the Course Connection object in K-12 Architecture Kit to associate a student with a course offering.

When Elijah signs up for the third grade, here's what happens.

1. The staff specify Elijah's current grade level.
2. They enroll him in classes.
3. They re-enroll him in the after-school program and school-provided meals.

Let's take a closer look at what's actually happening here and at the data records that represent his actual enrollment. We can actually view all of the records that represent him directly from Elijah's Contact record.

- Elijah's Contact record shows related _Grade Enrollments_—records that track past and present grade levels. To indicate that he's entering the third grade, staff specify a Current Grade Level of Third Grade on his Contact record, which sets the status of his second grade Grade Enrollment record to "former."
- His Contact record also shows related _Course Connections_—records that link a Contact to a Course Offering. Elijah’s Course Connections look like this.
    
    ![Diagram of Courses with Course Offerings and the Course Connections that connect students to them](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/k12_architecture_kit/images/complete-connections2.jpg)

## Let's Review How K-12 Architecture Kit Represents Classes and Programs

Congratulations! We've given you a whole lot of information, and we realize following along can be challenging. Let's review what you've learned about the way Valley Elementary sets up grades, classes, and programs at their school. They used:

- Academic Program Accounts to help organize Courses and other school programs and activities.
- Courses to represent classes and activities offered by the school.
- Course Offerings to represent the times and places where a specific instance of a Course is offered, including the person teaching the Course.
- Course Connections to actually enroll students in Course Offerings.