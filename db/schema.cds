namespace my.bankinfo;
    entity Banks{
        Key ID:UUID;
        Account:String;
        Bank:String;
        control:String;
        AccHolder:String;
        SwiftBic:String;
        Bnkey:Integer;
        Currency:String(3);

        history : Association to many ChangeHistory on history.entityId = ID and history.entityName = 'Banks';
}
entity GeneralInformation {
    key SupplierID              : String;
    SupplierName                : String;
    Country                     : String;
    Email                       : String;
    SupplierDetails             : String;
    AribaEmail                  : String;
    PaymentAdviceEmail          : String;
    TelephoneNumber             : String;
    ExtensionNumber             : String;
    FaxNumber                   : String;
    AddressStreet               : String;
    AddressHouseNumber          : String;
    AddressPostalCode           : String;
    Region                      : String;
    City                        : String;
    Language                    : String;
}

entity TaxIdentification {
    key VATRegistrationNumber   : String;
    AribaNetworkID              : String;
    DUNSNumber                  : String;
    IncomeTaxNumber             : String;
    VATNumber                   : String;
    ElsterTaxNumber             : String;
}

entity ChangeHistory {
    key ID         : UUID;
    action         : String;         // CREATE, READ, DELETE
    entityName     : String; 
    entityId       : UUID;
    data           : LargeString;   
    user           : String;
    timestamp      : Timestamp;
}

entity WithholdingTax {
    key WTaxCode: String(4) ;
    WHtaxCountry: String(7);
    WHtaxType: String(2);
    WJtaxCode: String(4);
    Liable: Boolean;
    RecipientType: String(2);
    Currencyy: String(3);
}
