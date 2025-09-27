using CatalogService as service from '../../srv/cat-service';
annotate service.Banks with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'Account',
                Value : Account,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Bank',
                Value : Bank,
            },
            {
                $Type : 'UI.DataField',
                Label : 'control',
                Value : control,
            },
            {
                $Type : 'UI.DataField',
                Label : 'AccHolder',
                Value : AccHolder,
            },
            {
                $Type : 'UI.DataField',
                Label : 'SwiftBic',
                Value : SwiftBic,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Bnkey',
                Value : Bnkey,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Currency',
                Value : Currency,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'Bnkey',
            Value : Bnkey,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Account',
            Value : Account,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Bank',
            Value : Bank,
        },
        {
            $Type : 'UI.DataField',
            Label : 'control',
            Value : control,
        },
        {
            $Type : 'UI.DataField',
            Label : 'AccHolder',
            Value : AccHolder,
        },
    ],
);

