"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.describeCourse = describeCourse;
function describeCourse(status) {
    // Your switch goes here. Handle all 5 states.
    // Each case should return a descriptive string using the state-specific fields.
    // Include the default/never check.
    switch (status.status) {
        case "DRAFT":
            return `Draft course created by ${status.createdBy} on ${status.createdAt.toLocaleString()}`;
        case "PUBLISHED":
            return `Published course with syllabus "${status.syllabus}" on ${status.publishedAt.toLocaleString()}`;
        case "ACTIVE":
            return `Active course with ${status.enrolledCount} enrolled students, starting on ${status.startDate.toString()}`;
        case "ARCHIVED":
            return `Archived course with ${status.finalEnrollmentCount} final enrollments, archived on ${status.archivedAt.toLocaleString()}`;
        case "CANCELLED":
            return `Cancelled course. Reason: ${status.reason}. Cancelled on ${status.cancelledAt.toLocaleString()}`;
        default:
            // Exhaustiveness check - this ensures all status types are handled
            const _exhaustiveCheck = status;
            return _exhaustiveCheck;
    }
}
