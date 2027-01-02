---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f9036a857e38988572b9b2dbe8642a4518c63df8c6aed8e93b6c42e9214faaa
title: Tableau Exchange에서 파트너 작성 커넥터 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/gallery_connectors.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/gallery_connectors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14560f17e8a916fcd6e528a94f0a30997e5835ffd5d47d4fad2c31e1ad4199d7
description: Find, install, and use partner-built connectors from the Tableau Exchange.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Exchange에서 파트너 작성 커넥터 사용

Tableau Desktop에는 파트너가 작성한 수십 개의 커넥터가 있으며, 이는 Tableau Exchange에서 선택할 수 있습니다.

고유한 커넥터를 만들고 Tableau Exchange에 제출하는 방법에 대한 자세한 내용은 [Tableau 커넥터 SDK로 작성된 커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/examples_connector_sdk.htm)를 참조하십시오.

## 파트너가 작성한 연결 선택 및 설치

연결 패널에서 파트너 작성 커넥터 또는 사용자 지정 커넥터를 사용할 수 있습니다.이러한 커넥터는 추가 연결 아래에 나열되어 있으며 [Tableau Exchange 커넥터](https://extensiongallery.tableau.com/connectors) 페이지에서도 사용할 수 있습니다.

1. 왼쪽 패널에서 연결을 클릭합니다.
2. 연결 패널의 추가 연결 섹션에서 사용하려는 커넥터를 클릭합니다.
3. 설치 후 Tableau 다시 시작을 클릭합니다.
    
    커넥터가 설치되면 연결 패널의 **서버에 연결** 섹션에 커넥터가 나타납니다.

**참고**: 커넥터를 로드할 수 없다는 경고가 표시되면 [Tableau Exchange 커넥터](https://extensiongallery.tableau.com/connectors) 페이지에서 필요한 .taco 파일을 설치하십시오.드라이버 설치 메시지가 표시되면 [Tableau Exchange](https://extensiongallery.tableau.com/connectors)로 이동하여 드라이버 다운로드 지침 및 위치를 확인하십시오.

## 연결 만들기

Tableau Exchange에서 설치한 커넥터를 사용하여 데이터에 연결하려면 다음을 수행합니다.

1. Tableau를 시작하고 연결에서 앞서 설치한 커넥터의 이름을 선택합니다.데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다.
2. 연결을 하는 데 필요한 정보를 입력합니다.
    
    테이블 또는 스키마 이름이 나열되어 있지 않은 경우 검색 아이콘을 클릭하거나, 텍스트 상자에 이름을 입력하고 검색 아이콘을 클릭한 후 해당 이름을 선택합니다.

## 데이터 작업

파트너 작성 커넥터를 사용하여 데이터에 연결한 경우 Tableau 지원 커넥터와 동일한 기능을 제공합니다.연결되면 다음과 같은 작업을 수행할 수 있습니다.

- [데이터 원본 정의](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm)
- [데이터 시각화](https://help.tableau.com/current/pro/desktop/ko-kr/getstarted_buildmanual_ex1basic.htm)
- [서버에 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_overview.htm)(서버에 커넥터가 설치된 경우)

**참고:** Tableau Cloud에 게시하는 기능은 현재 파트너 작성 커넥터에서 지원되지 않습니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/public/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/public/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

- [Tableau 커넥터 SDK로 작성된 커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/examples_connector_sdk.htm) - 고유한 커넥터를 만들어 Tableau Exchange에 제출합니다.

## 이 섹션의 다른 문서