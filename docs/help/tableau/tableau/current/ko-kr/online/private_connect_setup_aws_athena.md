---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a447d5a4bcdb4b63b8b66ad618de0ac924debaccf38866377b661593a26d1d8
title: Athena용 아웃바운드 비공개 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/current/online/ko-kr/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a28493ebcc02ffaed308939c065a6262ee572d2df9923cbab11c22384b7ff79
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Athena용 아웃바운드 비공개 연결

이 항목에서는 데이터 공급자와 관련된 설정 정보를 다룹니다. 비공개 연결 설정에 대한 일반 정보는 [아웃바운드 비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_setup_overview.htm)에서 참조하고, Tableau Cloud 끝점 설정에 대한 정보는 [아웃바운드 비공개 연결 설정: Tableau Cloud](https://help.tableau.com/current/online/ko-kr/private_connect_setup_tableau_cloud.htm)에서 참조하십시오.

## 필수 요건

- Tableau Cloud 사이트와 AWS에서 호스팅되는 데이터 공급자는 동일한 AWS 지역에 있어야 합니다. Tableau Cloud 포드 및 연관된 지역이 포함된 테이블은 [Tableau Cloud의 IP 주소](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)를 참조하십시오.

## 데이터 공급자에 필요한 Tableau Cloud 정보

해당하지 않습니다. Amazon Athena에는 끝점 서비스 구성이 필요하지 않습니다. 즉, Tableau Cloud에서 IAM(Identity and Access Management) ARN(Amazon 리소스 이름)을 가져와 끝점 서비스에 추가하지 않아도 됩니다.

## Tableau Cloud에 필요한 데이터 공급자 정보

Tableau Cloud에는 Amazon Athena의 끝점 서비스 이름이 필요합니다. [Amazon Athena 끝점 및 할당량](https://docs.aws.amazon.com/general/latest/gr/athena.html)의 목록에서 사이트 지역의 끝점 서비스 이름을 선택합니다. 참고로, '끝점' 열을 사용합니다.

참고: Tableau Cloud의 비공개 연결 만들기 대화 상자에서 예상되는 끝점 서비스 이름 형식에 맞게 도메인 이름 요소를 반대로 바꿉니다.

**예**

- **[Amazon Athena 끝점 및 할당량](https://docs.aws.amazon.com/general/latest/gr/athena.html) 페이지에서:**  
    끝점: athena.us-east-2.amazonaws.com
- **비공개 연결 만들기 대화 상자에서:**  
    끝점 서비스 이름: com.amazonaws.us-east-2.athena