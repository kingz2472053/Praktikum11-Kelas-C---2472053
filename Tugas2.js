var suggestions = [
    'Apple', 'Banana', 'Cherry', 'Durian',
    'Elderberry', 'Fig', 'Grape', 'Honeydew'
];

var recentSearch = [];
$(document).ready(function() {
    function renderSuggestions(query) {
        $('#suggestionBox').empty();

        if (query === '') {
            for (var i = 0; i < recentSearch.length; i++) {
                var item = '';
                item += '<div class="suggestion-item">';
                item += '<span>' + recentSearch[i] + '</span>';
                item += '<button class="btn-del" data-index="' + i + '">&times;</button>';
                item += '</div>';
                $('#suggestionBox').append(item);
            }
        } else {
            var matched = suggestions.filter(function(s) {
                return s.toLowerCase().indexOf(query.toLowerCase()) !== -1;
            });
            for (var j = 0; j < matched.length; j++) {
                var matchItem = '';
                matchItem += '<div class="suggestion-item">';
                matchItem += '<span>' + matched[j] + '</span>';
                matchItem += '</div>';
                $('#suggestionBox').append(matchItem);
            }
        }
    }
    $('#search-input').on('input', function() {
        var query = $.trim($(this).val());
        renderSuggestions(query);
        $('#suggestionBox').show();
    });
    $('#search-input').on('keypress', function(e) {
        if (e.which === 13) {
            var query = $.trim($(this).val());
            if (query !== '') {
                if (suggestions.indexOf(query) === -1) suggestions.push(query);
                if (recentSearch.indexOf(query) === -1) recentSearch.unshift(query);
                $('#suggestionBox').hide();
                $(this).val('');
            }
        }
    });
    $(document).on('click', function(event) {
        var isInside = $(event.target).closest('#searchWrapper').length > 0;
        if (!isInside) {
            $('#suggestionBox').hide();
        }
    });
    $('#suggestionBox').on('click', '.btn-del', function(e) {
        e.stopPropagation();
        var index = parseInt($(this).data('index'));
        recentSearch.splice(index, 1);
        renderSuggestions('');
    });

});