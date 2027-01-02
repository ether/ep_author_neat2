'use strict';

// History mode loads the timeslider page, which does not get the styles the
// live editor sets through aceSetAuthorStyle. Add the gutter border width
// (not its colour), so the text stays in the same place.
exports.eejsBlock_timesliderStyles = (hookName, args, cb) => {
  args.content += '<link rel="stylesheet" ' +
      'href="../../static/plugins/ep_author_neat2/static/css/timeslider.css">';
  return cb();
};
