---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2aa8d1c3fa290fe899986bb7be0be48139a26d8eb9918e3d0f995e8e10e4ac4
title: Dropbox
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_dropbox.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c66818033f94bdeb4ba437d5b58259cca59bc6f15a50954ac9538c837c68990
description: Connect Tableau to Dropbox data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Dropbox

이 문서에서는 Tableau를 Dropbox 데이터에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

**참고:** "Team" 폴더는 현재 Dropbox 커넥터를 통해 사용할 수 없습니다.

## 시작하기 전에

시작하기 전에 Dropbox 계정의 이메일 주소와 암호를 준비하십시오.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Dropbox를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 기본 브라우저에서 열리는 탭에서 다음을 수행합니다.
    
    1. 이메일 및 암호를 입력한 다음 로그인을 선택합니다.
    2. 허용을 선택하여 Tableau Desktop이 Dropbox 파일 및 폴더에 액세스하도록 허용합니다.
    3. 브라우저 창을 닫으라는 알림이 나타나면 창을 닫습니다.
    4. 연결할 파일을 검색하거나 선택한 다음 연결을 선택합니다.
        
        **참고:** 이 커넥터는 일부 파일 형식을 지원하지 않을 수 있습니다. 지원되지 않는 파일 형식은 회색으로 표시됩니다.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 시트 탭을 선택하여 분석을 시작합니다.

참고: Tableau는 Dropbox에서 피벗 테이블을 지원하지 않습니다.

## 데이터 해석기를 사용하여 데이터 지우기

분석할 데이터 원본을 최적화할 수 있는 경우 데이터 해석기를 사용하라는 메시지가 표시됩니다. 데이터 해석기는 하위 테이블을 검색하며, 이 하위 테이블을 사용하여 분석의 후속 단계에서 문제를 일으킬 수 있는 고유한 서식을 제거할 수 있습니다. 자세한 내용은 [데이터 해석기를 사용하여 Excel, CSV, PDF 및 Google 스프레드시트의 데이터 정리](https://help.tableau.com/current/pro/desktop/ko-kr/data_interpreter.htm)를 참조하십시오.

## Dropbox 문제 해결

### 여러 계정에 대한 연결

웹 작성을 사용하거나 웹에 게시하는 경우 동일한 통합 문서에서 여러 Dropbox 계정을 사용할 수 없습니다. Desktop에서는 여러 Dropbox 계정에 연결할 수 있습니다.

### Internet Explorer 11 및 Edge를 사용한 웹 작성

Internet Explorer 11 및 Edge에서는 보안되지 않은 연결(http)을 사용하여 서버에 액세스할 수 없습니다. 보안 연결(https)을 사용하거나 다른 브라우저로 전환하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.