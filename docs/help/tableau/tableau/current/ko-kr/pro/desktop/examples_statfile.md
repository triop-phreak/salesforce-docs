---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57f51806b649934b77e7a56fa6c67023675faef82e3b2b444afc37e2f1c95e4f
title: 통계 파일
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_statfile.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_statfile.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbc43bd9266830f846717fd4559df0f19005ef7abdd846d6336abb85ddfaf54a
description: Connect Tableau to a statistical file (SAS, SPSS, R) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 통계 파일

이 문서에서는 Tableau를 통계 파일에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

Tableau는 SAS(\*.sas7bdat), SPSS(\*.sav) 및 R(\*.rdata, \*.rda) 데이터 파일에 연결합니다.

**참고:** 2020.1 버전부터 Tableau는 더 이상 SASYZCR2로 압축된 통계 파일을 지원하지 않습니다. Tableau에서 파일을 읽을 수 있도록 하려면 다른 압축 체계를 사용하십시오.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 통계 파일을 선택하고 연결하려는 파일을 선택한 다음 열기를 선택합니다.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 시트 탭을 선택하여 분석을 시작합니다.
        
        두 개 이상의 테이블에 연결하는 방법에 대한 자세한 내용은 [데이터 조인](https://help.tableau.com/current/pro/desktop/ko-kr/joining_tables.htm)을 참조하십시오.

### 통계 파일 데이터 원본 예

다음은 Windows 컴퓨터에서 Tableau Desktop을 사용하는 통계 파일 데이터 원본의 예입니다.

![다양한 대출 신청에 대한 세부 정보가 담긴 데이터 테이블을 보여주는 통계 파일 예입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/examples_statisticalfile.png)

다음에 유의하십시오.

- 통계 파일 커넥터는 값 레이블을 지원하지 않습니다.
- 통계 파일 커넥터는 통계 파일당 테이블 하나만 지원합니다.
    
    "데이터 원본과 통신하는 동안 오류가 발생했습니다" 오류 메시지가 나타나는 경우 통계 파일에 개체가 하나만 포함되어 있으며, 해당 개체가 데이터 프레임 또는 행렬인지 확인하십시오. R 파일은 숨겨진 개체를 포함할 수 있으며, 이로 인해 빈 작업 공간처럼 보일 수 있습니다. 숨겨진 개체를 확인하려면 RStudio에서 `ls(environment(), all.names=TRUE)`를 실행하십시오.
- 통계 파일의 문자 인코딩을 변경할 수 있습니다. 자세한 내용은 [Change the character encoding for statistical files](#Changeencoding)(통계 파일의 문자 인코딩 변경)을 참조하십시오.

## R 데이터 파일 개체 및 형식 지원

R 데이터 파일에는 다음 개체 유형 중 하나만 포함되어야 합니다.

- 2차 행렬
- 벡터
- 인수
- 데이터 프레임

R 데이터 파일에 둘 이상의 개체가 포함될 경우 Tableau에서는 첫 번째 개체에 연결됩니다.

Tableau는 이진 형식을 사용하는 R 데이터 파일을 지원합니다.

ASCII 형식 파일은 Tableau Desktop에서 지원되지 않습니다. ASCII 형식인 .rdata 또는 .rda 파일을 사용하려고 하면 "Unable to read from file the table '' '\[TableauTemp\].\[_filename_.rdata\]' does not exist"라는 오류가 표시됩니다. 이 경우 다음과 같이 RStudio를 사용하여 파일을 바이너리 형식으로 저장할 수 있습니다.

1. 아직 없는 경우 RStudio를 다운로드합니다.
2. RStudio에서 R 데이터 파일을 엽니다. 오른쪽 위에 있는 글로벌 환경 창에 데이터 개체가 표시되어야 합니다.
3. 다음과 같이 "save()" 함수를 사용하여 개체를 새 파일에 저장합니다.
    
    `save(<objectName>,file="<filename>",ascii=FALSE)`
    
    여기서 <objectName>은 데이터 개체이고 <filename>은 새 파일의 이름이며 "FALSE"는 대/소문자를 구분합니다.
    
    > [!TIP]
    > 
    > **팁:** 이 함수에 대한 설명서를 빠르게 확인하려면 명령 프롬프트에 "?save"를 입력하십시오.

압축 파일은 Tableau Desktop에서 지원되지 않습니다. Gzip 또는 WinZip과 같은 다른 프로그램을 사용하여 파일의 압축을 푼 다음 Tableau에 연결해야 합니다.

## 통계 파일의 문자 인코딩 변경

Tableau는 파일의 문장 인코딩이나 입력 파일의 정보를 기반으로 통계 파일(예: SAS 또는 R 파일)의 데이터를 읽습니다. R 파일은 대개 운영 체제의 문자 인코딩을 사용하며, SAS 및 SPSS 파일은 이와 달리 파일에 문자 인코딩 정보가 포함되어 있습니다. 하지만 다른 인코딩을 지정해야 할 경우도 있습니다. 예를 들어 동료가 그리스 문자 인코딩을 사용하는 통계 파일을 보낸 경우 Tableau에서 파일을 사용하려면 그리스 문자 집합을 지정해야 합니다. 통계 파일을 읽을 때 다른 문자 집합을 사용해야 한다면 Tableau 데이터 원본 사용자 지정(TDC) 파일을 만들고 사용할 인코딩을 지정할 수 있습니다.

### TDC 파일 만들기

.tdc 파일은 단일 데이터 원본에 적용되는 XML 파일이며 데이터 원본 공급자의 공급업체 이름과 드라이버 이름 정보를 포함합니다. 통계 파일 커넥터의 경우 공급업체 및 드라이버 이름은 `stat-direct`입니다.

TDC 파일을 만들려면

1. 메모장과 같은 일반 텍스트 편집기를 엽니다.
2. 아래에 제공된 샘플의 정보를 복사하여 텍스트 파일에 붙여 넣은 다음 `source-charset` 값을 지정합니다. (인코딩 목록에 대해서는 [통계 파일 커넥터에서 지원되는 사용자 정의 인코딩](https://help.tableau.com/current/pro/desktop/ko-kr/statfile_char_encoding.htm)을 참조하십시오.)
3. 파일을 .tdc 확장명을 사용하여 저장(예: `r-statsfile.tdc`)한 다음 내 Tableau 리포지토리\\Datasources 폴더에 배치합니다.

### 샘플 TDC 파일의 source-charset 값 설정

다음 TDC 파일 예제에서는 통계 파일 데이터 원본에 대해 `source-charset` 값을 `shift-jis`로 설정합니다.

```
<connection-customization class='stat-direct' enabled='true' version='10.0'>
<vendor name='stat-direct' />
<driver name='stat-direct' />
  <customizations>
    <customization name='source-charset' value='shift-jis' />
  </customizations>
</connection-customization>
```

중요: TDC 파일은 연결 기능을 사용자 지정하거나 데이터 연결과 관련된 문제를 진단하고 해결하는 데 활용할 수 있습니다. Tableau는 사용자가 이러한 파일을 수정할 수 있는 모든 가능성을 철저히 테스트할 수 없습니다. TDC 파일을 만들어 사용하려면 수동 편집이 필요하며, 프로덕션 환경에 배포하기 전에 철저히 테스트하는 것이 중요합니다.

## .ttde 및 .hhyper 파일 정보

컴퓨터의 디렉터리를 탐색할 때 .ttde 또는 .hhyper 파일에 주의해야 합니다. 데이터에 연결하는 Tableau 데이터 원본을 만드는 경우 Tableau가 .ttde 또는 .hhyper 파일을 만듭니다. 섀도 추출이라고도 알려진 이 파일을 사용하여 Tableau Desktop에서 데이터 원본 로드 속도를 향상시킬 수 있습니다. 섀도 추출은 표준 Tableau 추출과 유사하게 기초 데이터 및 기타 정보를 포함하지만 다른 형식으로 저장되며 데이터 복구에 사용할 수 없습니다.

**참고**: 2024.2 이후의 Tableau 버전에서는 .tde 파일이 더 이상 지원되지 않습니다. 이제 모든 추출은 .hyper 형식입니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

## 이 섹션의 다른 문서