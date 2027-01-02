---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 751a82f8d22a9f6702178c5d69db39a472a1c9283f4ee487f61b15971e6a9c39
title: Microsoft SQL용 아웃바운드 비공개 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/private_connect_setup_aws_mssql.md
canonical_url: https://help.tableau.com/current/online/ko-kr/private_connect_setup_aws_mssql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b29e93e034713f4203f47249a29796679d5617f46451a995257ccd90924686d
description: Set up a private connection for Microsoft SQL in Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Microsoft SQL용 아웃바운드 비공개 연결

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

이 항목에서는 데이터 공급자와 관련된 설정 정보를 다룹니다. 비공개 연결 설정에 대한 일반 정보는 [아웃바운드 비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_setup_overview.htm)에서 참조하고, Tableau Cloud 끝점 설정에 대한 정보는 [아웃바운드 비공개 연결 설정: Tableau Cloud](https://help.tableau.com/current/online/ko-kr/private_connect_setup_tableau_cloud.htm)에서 참조하십시오.

## 필수 요건

1. 데이터베이스가 RDS에서 호스팅되는 경우: [Amazon RDS 환경 설정](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html)
2. [Microsoft SQL DB 인스턴스 만들기 및 연결](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.SQLServer.html)
3. [인스턴스 앞에 네트워크 부하 분산 장치 만들기](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html). Tableau Cloud 사이트와 Microsoft SQL 인스턴스가 서로 다른 지역에 있는 경우 부하 분산 장치가 여러 AWS 가용성 영역에 배포되어 있는지 확인합니다. 부하 분산 장치가 여러 AWS 가용성 영역에 배포된 경우 교차 영역 부하 분산을 사용하도록 설정합니다.
4. [네트워크 부하 분산 장치에 대한 VPC 끝점 서비스 만들기](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html). Tableau Cloud 사이트와 Microsoft SQL 인스턴스가 서로 다른 지역에 있는 경우 Tableau Cloud 사이트의 지역이 끝점 서비스의 지원되는 지역 탭에 있는지 확인합니다.

## 데이터 공급자에 필요한 Tableau Cloud 정보

IAM ARN은 AWS의 끝점 서비스에서 허용된 주체로 추가해야 합니다.

IAM ARN을 가져오려면 다음을 수행하십시오.

1. TCM(Tableau Cloud Manager)에 로그인합니다.
2. 설정으로 이동합니다.
3. 비공개 연결 탭을 선택합니다.
4. IAM 지역 및 ARN을 확장합니다.
5. Tableau Cloud 사이트의 지역을 찾습니다.
6. 동작(...) 메뉴에서 IAM ARN 복사를 선택합니다.

Tableau Cloud의 IAM ARN을 복사한 후 [끝점 서비스 구성](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions)의 지침에 따라 해당 ARN을 끝점 서비스에서 허용되는 주체로 허용합니다.

## Tableau Cloud에 필요한 데이터 공급자 정보

AWS 관리 콘솔 또는 AWS CLI를 사용하여 Tableau Cloud의 비공개 연결 만들기 대화 상자에 필요한 끝점 서비스 이름을 가져옵니다.

## 대안적 접근 방법

필수 요건 및 후속 섹션의 개략적인 단계 대신 블로그 게시물 [Salesforce Data Cloud 및 Amazon Redshift용 비공개 연결로 Agentforce 데이터 보안 강화 – 3부(영문)](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/)를 사용하여 Redshift와 Salesforce Data Cloud 간의 비공개 연결 구성에 대한 정보를 확인할 수 있습니다. 대신 Microsoft SQL 및 Tableau Cloud에서 작동하도록 아래에 설명된 지침을 조정하십시오.

블로그 게시물에서 다음 섹션의 지침을 완전히 따르십시오.

- 네트워크 부하 분산 장치에 대한 보안 그룹 만들기
- 대상 그룹 만들기
- 부하 분산 장치 만들기

그런 다음 블로그 게시물의 '끝점 서비스 만들기' 섹션에서 다음을 수행합니다.

- 9~12단계 대신 위의 [데이터 공급자에 필요한 Tableau Cloud 정보](#private-connect-info-for-data-provider) 섹션을 사용하여 IAM ARN을 가져옵니다.
- 14단계에서는 끝점 서비스에 허용된 주체를 추가할 때 주체 ID 대신 IAM ARN을 사용합니다.
- 15단계에서 끝점 서비스 이름을 기록해 둡니다.
- 17단계 이상의 경우 [비공개 연결 설정: Tableau Cloud](https://help.tableau.com/current/online/ko-kr/private_connect_setup_tableau_cloud.htm)에 따라 Tableau Cloud에서 비공개 연결을 설정합니다.