---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25a6900b0c14befd67c3fd2d6494e85e899ec72981407ffcacb128067f9a6664
title: OData
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_odata.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_odata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82997914eb88f4227264f70d749dcca8a412e38c1090fe908502e0afb031e087
description: Connect Tableau to an OData data source (V1, V2, and V4).
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# OData

이 문서에서는 Tableau를 OData 데이터 원본에 연결하는 방법을 설명합니다. Tableau는 OData V1, V2 및 V4에 연결합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터의 서버 URL
- 로그인 자격 증명(사용자 이름 및 비밀번호)(필요한 경우)

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 OData를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    1. **서버**에 다음 중 하나를 입력합니다.
        - 서비스 내의 모든 피드에 액세스하는 서비스 URL
        - 특정 데이터 피드에 액세스하는 피드 URL
    2. **인증** 드롭다운에서 이 연결의 인증 모드를 선택합니다.
        
        - 사용자 이름 및 비밀번호를 선택한 경우 사용자 이름 및 비밀번호도 입력합니다.
        
        - 그렇지 않은 경우 **인증 없음**을 선택합니다.
    3. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
        
        참고: 데이터 원본을 Tableau Server 또는 Tableau Cloud에 게시하는 경우 데이터 원본 이름이 255자로 제한됩니다. 이보다 긴 이름은 `RepositoryException` 오류를 유발합니다.
    2. 시트 탭을 선택하여 분석을 시작합니다.
        
        시트 탭을 선택하면 Tableau에서 추출을 생성하고 데이터를 가져옵니다. 추출에 대한 자세한 내용은 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)을 참조하십시오.
        
        **참고:** Tableau Desktop은 OData에 대한 추출만 지원합니다.

## OData 커넥터 지원

- OData 커넥터는 추출만 지원하므로 일부 OData V4 기능은 지원되지 않습니다. 예를 들어, `$expand` 또는 `$select`와 같은 대화형 쿼리 인수가 있습니다.
- Tableau는 다음과 같은 OData 버전 및 형식을 지원합니다.
    - OData V1 및 V2 – 피드 응답에 대한 OData XML/Atom 형식을 지원합니다.
    - OData V4 및 V4.01 – 피드 응답에 대한 OData-JSON 형식을 지원합니다.
- Tableau에서는 모든 지원되는 OData 서비스에 대한 메타데이터 문서가 XML 형식이라고 가정합니다.
- 모음 값 속성은 지원되지 않으며 Tableau는 이를 null로 해석합니다.

**참고:** Intelex와 같은 타사 OData 서비스 또는 피드를 사용할 경우 성공적인 데이터 연결 및 추출을 보장할 수 없습니다. Tableau 고객 지원은 타사의 OData 연결에 대해 기본적인 수준의 문제 해결을 제공합니다. Tableau 고객 지원은 Apache Olingo 라이브러리에 액세스할 수 없습니다. 심층적인 OData 문제 해결은 시스템 관리자에게 문의하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.