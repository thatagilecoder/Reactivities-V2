using System;
using AutoMapper;
using Domain;
using MediatR;
using Persistence;

namespace Application.Activities.Commands;

public class EditActivity
{
    // we will not return anything from this one
    public class Command : IRequest
    {
        public Activity Activity { get; set; }
    }

    public class Handler(AppDbContext context, IMapper mapper) : IRequestHandler<Command>
    {
        public async Task Handle(Command request, CancellationToken cancellationToken)
        {
            // first get activity from database
            var activity = await context.Activities.FindAsync([request.Activity.Id], cancellationToken);
            if (activity == null) throw new Exception("Cannot find Activity");

            // Use this way if not using automapper, not recommended
            //activity.Title = request.Activity.Title;

            mapper.Map(request.Activity, activity);

            await context.SaveChangesAsync(cancellationToken);
        }
    }
}
