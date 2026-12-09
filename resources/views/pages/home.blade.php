@extends('layouts.app')

@section('content')
    <div id="toast-container" class="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none"></div>

    @include('components.hero')

    <main>
        <section id="projects" class="py-20 sm:py-28 border-b border-zinc-200 dark:border-zinc-800">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div id="projects-grid" class="grid grid-cols-1 md:grid-cols-2 gap-6"></div>
            </div>
        </section>

        @include('components.project-modal')
        @include('components.cv-modal')
    </main>
@endsection
